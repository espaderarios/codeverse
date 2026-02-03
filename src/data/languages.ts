export interface Language {
  id: string;
  name: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  icon: string;
  color: string;
  roadmap: RoadmapPath[];
}

export interface RoadmapPath {
  level: 'beginner' | 'intermediate' | 'advanced';
  topics: Topic[];
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  codeExamples: CodeExample[];
  practiceExercises?: PracticeExercise[];
}

export interface CodeExample {
  language: string;
  code: string;
  explanation: string;
}

export interface PracticeExercise {
  id: string;
  title: string;
  description: string;
  starterCode: string;
  solution: string;
  hints: string[];
}

export interface LanguageCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  languages: string[];
}

export const languageCategories: LanguageCategory[] = [
  {
    id: 'web-development',
    name: 'Web Development',
    icon: '🌐',
    description: 'Build modern websites and web applications',
    languages: ['html', 'css', 'javascript', 'typescript']
  },
  {
    id: 'programming-fundamentals',
    name: 'Programming Fundamentals',
    icon: '🖥️',
    description: 'Core computer science and programming concepts',
    languages: ['python', 'java', 'c', 'cpp', 'csharp']
  },
  {
    id: 'mobile-development',
    name: 'Mobile Development',
    icon: '📱',
    description: 'Create native and cross-platform mobile apps',
    languages: ['kotlin', 'swift', 'dart']
  },
  {
    id: 'backend',
    name: 'Backend / Server',
    icon: '⚙️',
    description: 'Server-side programming and APIs',
    languages: ['nodejs', 'php', 'ruby', 'go', 'rust']
  },
  {
    id: 'data-ai',
    name: 'Data / AI',
    icon: '📊',
    description: 'Data science, machine learning, and AI',
    languages: ['python-data', 'r', 'sql']
  },
  {
    id: 'game-development',
    name: 'Game Development',
    icon: '🎮',
    description: 'Build games with popular engines',
    languages: ['csharp-unity', 'cpp-unreal', 'lua']
  },
  {
    id: 'systems',
    name: 'Systems / Low-level',
    icon: '🔧',
    description: 'System programming and low-level development',
    languages: ['assembly', 'rust-systems', 'c-systems']
  }
];

export const languages: Language[] = [
  {
    id: 'python',
    name: 'Python',
    description: 'Versatile language perfect for beginners, data science, and web development',
    category: 'programming-fundamentals',
    difficulty: 'beginner',
    icon: '🐍',
    color: 'bg-blue-500',
    roadmap: [
      {
        level: 'beginner',
        topics: [
          {
            id: 'python-basics',
            title: 'Python Basics',
            description: 'Learn the fundamentals of Python programming',
            lessons: [
              {
                id: 'what-is-python',
                title: 'What is Python?',
                content: 'Python is a high-level, interpreted programming language known for its simplicity and readability. Created by Guido van Rossum and first released in 1991, Python emphasizes code readability with its notable use of significant whitespace. It supports multiple programming paradigms and is widely used in web development, data science, AI, and automation.',
                codeExamples: [
                  {
                    language: 'python',
                    code: '# Your first Python program\nprint("Hello, World!")\n\n# Python as a calculator\nprint(2 + 3)\nprint(10 * 5)\n\n# Variables and basic operations\nname = "Alice"\nage = 25\nprint(f"My name is {name} and I am {age} years old")',
                    explanation: 'Basic Python syntax and operations'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'python-hello-exercise',
                    title: 'Personalized Greeting',
                    description: 'Write a Python program that asks for the user\'s name and prints a personalized greeting.',
                    starterCode: '# Ask for user\'s name\nname = input("What is your name? ")\n\n# Print personalized greeting\nprint("Hello, " + name + "!")',
                    solution: '# Ask for user\'s name\nname = input("What is your name? ")\n\n# Print personalized greeting\nprint(f"Hello, {name}! Welcome to Python programming!")',
                    hints: ['Use input() to get user input', 'Use f-strings for easy string formatting', 'You can also use string concatenation with +']
                  }
                ]
              },
              {
                id: 'variables-data-types',
                title: 'Variables and Data Types',
                content: 'In Python, variables are created when you assign a value to them. Python is dynamically typed, meaning you don\'t need to declare the type of a variable. The basic data types include integers (int), floating-point numbers (float), strings (str), and booleans (bool). Python also has built-in data structures like lists, tuples, dictionaries, and sets.',
                codeExamples: [
                  {
                    language: 'python',
                    code: '# Basic data types\nname = "Alice"           # String\nage = 25                 # Integer\nheight = 5.6             # Float\nis_student = True        # Boolean\n\n# Data structures\nfruits = ["apple", "banana", "orange"]    # List\ncoordinates = (10, 20)                     # Tuple\nperson = {"name": "Bob", "age": 30}         # Dictionary\nunique_numbers = {1, 2, 3, 4}              # Set',
                    explanation: 'Python data types and basic operations'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'python-data-types-exercise',
                    title: 'Student Profile',
                    description: 'Create a student profile with different data types and print formatted information.',
                    starterCode: '# Create variables for student profile\nstudent_name = \nstudent_age = \nstudent_gpa = \nis_honors_student = \ncourses = ',
                    solution: '# Create variables for student profile\nstudent_name = "John Doe"\nstudent_age = 20\nstudent_gpa = 3.8\nis_honors_student = True\ncourses = ["Math", "Science", "English", "History"]',
                    hints: ['Use string for name', 'Use integer for age', 'Use float for GPA', 'Use boolean for honors status', 'Use list for courses']
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        level: 'intermediate',
        topics: [
          {
            id: 'python-functions',
            title: 'Functions and Modules',
            description: 'Learn how to create reusable functions and work with modules',
            lessons: [
              {
                id: 'python-functions-basics',
                title: 'Functions',
                content: 'Functions are reusable blocks of code that perform specific tasks. They help organize code, reduce repetition, and make programs more modular. Python functions are defined using the def keyword, can accept parameters, and can return values. You can also use default parameters, keyword arguments, and variable-length arguments.',
                codeExamples: [
                  {
                    language: 'python',
                    code: '# Basic function\ndef greet(name):\n    return f"Hello, {name}!"\n\n# Function with default parameter\ndef greet_with_title(name, title="Mr./Ms."):\n    return f"Hello, {title} {name}!"\n\n# Function with multiple return values\ndef calculate_operations(a, b):\n    return a + b, a - b, a * b, a / b',
                    explanation: 'Different types of functions in Python'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'python-functions-exercise',
                    title: 'Mathematical Functions',
                    description: 'Create functions for common mathematical operations.',
                    starterCode: '# Function to calculate factorial\ndef factorial(n):\n    # Your code here\n    pass',
                    solution: '# Function to calculate factorial\ndef factorial(n):\n    if n < 0:\n        return "Factorial not defined for negative numbers"\n    elif n == 0:\n        return 1\n    else:\n        result = 1\n        for i in range(1, n + 1):\n            result *= i\n        return result',
                    hints: ['Use loops for factorial calculation', 'Handle edge cases like negative numbers', 'Use return statement to return values']
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        level: 'advanced',
        topics: [
          {
            id: 'python-oop',
            title: 'Object-Oriented Programming',
            description: 'Learn OOP concepts with classes and objects',
            lessons: [
              {
                id: 'python-classes-basics',
                title: 'Classes and Objects',
                content: 'Object-Oriented Programming (OOP) is a programming paradigm based on the concept of objects, which can contain data and code. In Python, classes are blueprints for creating objects. Key OOP concepts include encapsulation, inheritance, polymorphism, and abstraction.',
                codeExamples: [
                  {
                    language: 'python',
                    code: '# Basic class definition\nclass Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    \n    def greet(self):\n        return f"Hello, I\'m {self.name} and I\'m {self.age} years old."\n\n# Class with inheritance\nclass Student(Person):\n    def __init__(self, name, age, grade):\n        super().__init__(name, age)\n        self.grade = grade',
                    explanation: 'Basic class definition and inheritance in Python'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'python-oop-exercise',
                    title: 'Bank Account System',
                    description: 'Create a simple banking system using classes.',
                    starterCode: 'class BankAccount:\n    def __init__(self, account_number, owner_name, balance=0):\n        self.account_number = account_number\n        self.owner_name = owner_name\n        self.balance = balance',
                    solution: 'class BankAccount:\n    def __init__(self, account_number, owner_name, balance=0):\n        self.account_number = account_number\n        self.owner_name = owner_name\n        self.balance = balance\n    \n    def deposit(self, amount):\n        if amount > 0:\n            self.balance += amount\n            return f"Deposited ${amount}. New balance: ${self.balance}"\n    \n    def withdraw(self, amount):\n        if amount > 0 and amount <= self.balance:\n            self.balance -= amount\n            return f"Withdrew ${amount}. New balance: ${self.balance}"',
                    hints: ['Validate deposit and withdrawal amounts', 'Check for sufficient funds before withdrawal', 'Use methods to encapsulate behavior']
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    description: 'The language of the web - essential for frontend and backend development',
    category: 'web-development',
    difficulty: 'beginner',
    icon: '🟨',
    color: 'bg-yellow-500',
    roadmap: [
      {
        level: 'beginner',
        topics: [
          {
            id: 'js-basics',
            title: 'JavaScript Fundamentals',
            description: 'Learn the core concepts of JavaScript programming',
            lessons: [
              {
                id: 'what-is-javascript',
                title: 'What is JavaScript?',
                content: 'JavaScript is a high-level, interpreted programming language that enables interactive web pages. It is an essential part of web applications, alongside HTML and CSS. JavaScript allows you to implement complex features on web pages, including dynamic content, interactive forms, animations, and much more. Originally created by Brendan Eich in 1995, JavaScript has evolved from a simple scripting language to a powerful, full-featured programming language that can run both in browsers and on servers (Node.js).',
                codeExamples: [
                  {
                    language: 'javascript',
                    code: '// Your first JavaScript program\nconsole.log("Hello, World!");\n\n// JavaScript in HTML\n<script>\n  alert("Welcome to JavaScript!");\n</script>',
                    explanation: 'Basic JavaScript output using console.log() and alert() functions'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'js-hello-exercise',
                    title: 'Display Your Name',
                    description: 'Write a JavaScript program that displays your name in both the console and as an alert.',
                    starterCode: '// Display your name in the console\n\n// Display your name as an alert',
                    solution: '// Display your name in the console\nconsole.log("Your Name");\n\n// Display your name as an alert\nalert("Your Name");',
                    hints: ['Use console.log() for console output', 'Use alert() for popup messages', 'Replace "Your Name" with your actual name']
                  }
                ]
              },
              {
                id: 'js-variables-data-types',
                title: 'Variables and Data Types',
                content: 'In JavaScript, variables are containers for storing data values. JavaScript supports various data types including numbers, strings, booleans, objects, and more. You can declare variables using var, let, or const. Modern JavaScript prefers let and const over var for better scope management and to avoid common programming errors.',
                codeExamples: [
                  {
                    language: 'javascript',
                    code: '// Variable declarations\nlet name = "John";\nconst age = 25;\nvar isStudent = true;\n\n// Different data types\nlet number = 42;\nlet decimal = 3.14;\nlet text = "Hello, JavaScript!";\nlet isActive = false;\nlet nothing = null;\nlet undefinedVar;\n\n// Object and array\nlet person = { name: "Alice", age: 30 };\nlet colors = ["red", "green", "blue"];',
                    explanation: 'Different ways to declare variables and various JavaScript data types'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'js-variables-exercise',
                    title: 'Create a Profile',
                    description: 'Create variables to store your profile information including name, age, and hobbies.',
                    starterCode: '// Create variables for your profile\nlet name =\nlet age =\nlet hobbies =\n\n// Display your profile\nconsole.log("Name:", name);',
                    solution: '// Create variables for your profile\nlet name = "John Doe";\nlet age = 25;\nlet hobbies = ["coding", "reading", "gaming"];\n\n// Display your profile\nconsole.log("Name:", name);\nconsole.log("Age:", age);\nconsole.log("Hobbies:", hobbies.join(", "));',
                    hints: ['Use let for variables that might change', 'Store hobbies in an array', 'Use console.log() to display each piece of information']
                  }
                ]
              },
              {
                id: 'js-operators',
                title: 'Operators and Expressions',
                content: 'JavaScript operators are symbols that perform operations on operands. They include arithmetic operators (+, -, *, /), comparison operators (==, ===, !=, !==), logical operators (&&, ||, !), and assignment operators (=, +=, -=). Understanding operators is crucial for building logic in your programs.',
                codeExamples: [
                  {
                    language: 'javascript',
                    code: '// Arithmetic operators\nlet sum = 10 + 5;\nlet difference = 10 - 5;\nlet product = 10 * 5;\nlet quotient = 10 / 5;\nlet remainder = 10 % 3;\n\n// Comparison operators\nconsole.log(10 == "10");  // true (loose equality)\nconsole.log(10 === "10"); // false (strict equality)\nconsole.log(10 > 5);      // true\nconsole.log(10 <= 10);    // true\n\n// Logical operators\nlet x = 5;\nconsole.log(x > 0 && x < 10); // true\nconsole.log(x > 10 || x < 0); // false\nconsole.log(!(x > 5));        // true',
                    explanation: 'Different types of operators in JavaScript and how they work'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'js-operators-exercise',
                    title: 'Calculator Operations',
                    description: 'Perform basic arithmetic operations and comparisons with given numbers.',
                    starterCode: 'let a = 15;\nlet b = 4;\n\n// Calculate sum, difference, product, quotient\nlet sum =\nlet difference =\nlet product =\nlet quotient =\n\n// Check if a is greater than b\nlet isGreater =',
                    solution: 'let a = 15;\nlet b = 4;\n\n// Calculate sum, difference, product, quotient\nlet sum = a + b;        // 19\nlet difference = a - b; // 11\nlet product = a * b;    // 60\nlet quotient = a / b;   // 3.75\n\n// Check if a is greater than b\nlet isGreater = a > b; // true\n\nconsole.log("Sum:", sum);\nconsole.log("Difference:", difference);\nconsole.log("Product:", product);\nconsole.log("Quotient:", quotient);\nconsole.log("Is a greater than b?", isGreater);',
                    hints: ['Use + for addition', 'Use - for subtraction', 'Use * for multiplication', 'Use / for division', 'Use > for comparison']
                  }
                ]
              }
            ]
          },
          {
            id: 'js-control-flow',
            title: 'Control Flow and Functions',
            description: 'Learn how to control program execution and create reusable functions',
            lessons: [
              {
                id: 'js-conditionals',
                title: 'Conditional Statements',
                content: 'Conditional statements allow your program to make decisions and execute different code based on different conditions. JavaScript supports if, else if, else statements, as well as switch statements for multiple conditions. These are fundamental for creating dynamic and responsive programs.',
                codeExamples: [
                  {
                    language: 'javascript',
                    code: '// If-else statements\nlet age = 18;\n\nif (age < 13) {\n  console.log("You are a child.");\n} else if (age < 18) {\n  console.log("You are a teenager.");\n} else if (age < 65) {\n  console.log("You are an adult.");\n} else {\n  console.log("You are a senior.");\n}\n\n// Switch statement\nlet day = "Monday";\nswitch (day) {\n  case "Monday":\n    console.log("Start of the work week");\n    break;\n  case "Friday":\n    console.log("Almost weekend!");\n    break;\n  default:\n    console.log("Regular day");\n}',
                    explanation: 'Using if-else chains and switch statements for conditional logic'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'js-conditionals-exercise',
                    title: 'Grade Calculator',
                    description: 'Create a program that converts numeric grades to letter grades.',
                    starterCode: 'let grade = 85;\nlet letterGrade;\n\n// Convert numeric grade to letter grade\n// 90-100: A, 80-89: B, 70-79: C, 60-69: D, below 60: F\n\nif (grade >= 90) {\n  letterGrade = "A";\n} else if',
                    solution: 'let grade = 85;\nlet letterGrade;\n\n// Convert numeric grade to letter grade\n// 90-100: A, 80-89: B, 70-79: C, 60-69: D, below 60: F\n\nif (grade >= 90) {\n  letterGrade = "A";\n} else if (grade >= 80) {\n  letterGrade = "B";\n} else if (grade >= 70) {\n  letterGrade = "C";\n} else if (grade >= 60) {\n  letterGrade = "D";\n} else {\n  letterGrade = "F";\n}\n\nconsole.log(`Numeric grade: ${grade}`);\nconsole.log(`Letter grade: ${letterGrade}`);',
                    hints: ['Use if-else if-else chain', 'Check highest grades first', 'Use >= for inclusive ranges']
                  }
                ]
              },
              {
                id: 'js-loops',
                title: 'Loops',
                content: 'Loops allow you to execute code repeatedly. JavaScript provides several types of loops: for loops, while loops, do-while loops, and for...of loops for iterating over arrays. Loops are essential for processing collections of data and repeating operations efficiently.',
                codeExamples: [
                  {
                    language: 'javascript',
                    code: '// For loop\nfor (let i = 0; i < 5; i++) {\n  console.log("Iteration:", i);\n}\n\n// While loop\nlet count = 0;\nwhile (count < 3) {\n  console.log("Count:", count);\n  count++;\n}\n\n// For...of loop with arrays\nlet fruits = ["apple", "banana", "orange"];\nfor (let fruit of fruits) {\n  console.log("Fruit:", fruit);\n}\n\n// For...in loop with objects\nlet person = { name: "John", age: 30, city: "New York" };\nfor (let key in person) {\n  console.log(`${key}: ${person[key]}`);\n}',
                    explanation: 'Different types of loops and when to use each one'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'js-loops-exercise',
                    title: 'Number Summation',
                    description: 'Calculate the sum of numbers from 1 to 10 using a loop.',
                    starterCode: 'let sum = 0;\n\n// Use a loop to add numbers from 1 to 10\nfor (let i = 1; i <= 10; i++) {\n  // Add i to sum\n}\n\nconsole.log("Sum of numbers 1-10:", sum);',
                    solution: 'let sum = 0;\n\n// Use a loop to add numbers from 1 to 10\nfor (let i = 1; i <= 10; i++) {\n  sum += i; // Add i to sum\n}\n\nconsole.log("Sum of numbers 1-10:", sum); // Output: 55',
                    hints: ['Use the += operator to add to sum', 'The loop should go from 1 to 10 inclusive', 'sum += i is shorthand for sum = sum + i']
                  }
                ]
              },
              {
                id: 'js-functions',
                title: 'Functions',
                content: 'Functions are reusable blocks of code that perform specific tasks. They help organize code, reduce repetition, and make programs more modular. JavaScript supports function declarations, function expressions, arrow functions, and functions with parameters and return values.',
                codeExamples: [
                  {
                    language: 'javascript',
                    code: '// Function declaration\nfunction greet(name) {\n  return `Hello, ${name}!`;\n}\n\n// Function expression\nconst add = function(a, b) {\n  return a + b;\n};\n\n// Arrow function\nconst multiply = (a, b) => a * b;\n\n// Function with default parameters\nfunction introduce(name = "Guest", age = 0) {\n  return `My name is ${name} and I am ${age} years old.`;\n}\n\n// Using functions\nconsole.log(greet("Alice"));\nconsole.log(add(5, 3));\nconsole.log(multiply(4, 7));\nconsole.log(introduce("Bob", 25));\nconsole.log(introduce());',
                    explanation: 'Different ways to define and use functions in JavaScript'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'js-functions-exercise',
                    title: 'Temperature Converter',
                    description: 'Create functions to convert between Celsius and Fahrenheit.',
                    starterCode: '// Function to convert Celsius to Fahrenheit\nfunction celsiusToFahrenheit(celsius) {\n  // Formula: (C × 9/5) + 32\n}\n\n// Function to convert Fahrenheit to Celsius\nfunction fahrenheitToCelsius(fahrenheit) {\n  // Formula: (F - 32) × 5/9\n}\n\n// Test your functions\nconsole.log(celsiusToFahrenheit(0));    // Should be 32\nconsole.log(celsiusToFahrenheit(100));  // Should be 212\nconsole.log(fahrenheitToCelsius(32));   // Should be 0',
                    solution: '// Function to convert Celsius to Fahrenheit\nfunction celsiusToFahrenheit(celsius) {\n  // Formula: (C × 9/5) + 32\n  return (celsius * 9/5) + 32;\n}\n\n// Function to convert Fahrenheit to Celsius\nfunction fahrenheitToCelsius(fahrenheit) {\n  // Formula: (F - 32) × 5/9\n  return (fahrenheit - 32) * 5/9;\n}\n\n// Test your functions\nconsole.log(celsiusToFahrenheit(0));    // Should be 32\nconsole.log(celsiusToFahrenheit(100));  // Should be 212\nconsole.log(fahrenheitToCelsius(32));   // Should be 0',
                    hints: ['Use the return statement to return values', 'Remember the order of operations', 'Test with known values to verify correctness']
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        level: 'intermediate',
        topics: [
          {
            id: 'js-dom-manipulation',
            title: 'DOM Manipulation',
            description: 'Learn how to interact with and modify HTML elements using JavaScript',
            lessons: [
              {
                id: 'js-dom-basics',
                title: 'DOM Selection and Manipulation',
                content: 'The Document Object Model (DOM) represents the structure of HTML documents. JavaScript can select, modify, create, and delete HTML elements dynamically. This allows you to create interactive web pages that respond to user actions and update content without reloading the page.',
                codeExamples: [
                  {
                    language: 'javascript',
                    code: '// Selecting elements\nconst title = document.getElementById(\'main-title\');\nconst paragraphs = document.getElementsByTagName(\'p\');\nconst buttons = document.getElementsByClassName(\'btn\');\nconst firstButton = document.querySelector(\'.btn\');\nconst allButtons = document.querySelectorAll(\'.btn\');\n\n// Modifying elements\ntitle.textContent = \'New Title\';\ntitle.innerHTML = \'<em>New Title</em>\';\ntitle.style.color = \'blue\';\ntitle.classList.add(\'highlight\');\ntitle.classList.remove(\'old-class\');\n\n// Creating elements\nconst newDiv = document.createElement(\'div\');\nnewDiv.textContent = \'New content\';\ndocument.body.appendChild(newDiv);',
                    explanation: 'Different ways to select and manipulate DOM elements'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'js-dom-exercise',
                    title: 'Interactive Counter',
                    description: 'Create a simple counter that increments when a button is clicked.',
                    starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Counter</title>\n</head>\n<body>\n  <h1>Counter: <span id="count">0</span></h1>\n  <button id="increment">Increment</button>\n  <button id="decrement">Decrement</button>\n  <button id="reset">Reset</button>\n  \n  <script>\n    // Your JavaScript code here\n  </script>\n</body>\n</html>',
                    solution: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Counter</title>\n</head>\n<body>\n  <h1>Counter: <span id="count">0</span></h1>\n  <button id="increment">Increment</button>\n  <button id="decrement">Decrement</button>\n  <button id="reset">Reset</button>\n  \n  <script>\n    let count = 0;\n    const countDisplay = document.getElementById(\'count\');\n    const incrementBtn = document.getElementById(\'increment\');\n    const decrementBtn = document.getElementById(\'decrement\');\n    const resetBtn = document.getElementById(\'reset\');\n    \n    incrementBtn.addEventListener(\'click\', () => {\n      count++;\n      countDisplay.textContent = count;\n    });\n    \n    decrementBtn.addEventListener(\'click\', () => {\n      count--;\n      countDisplay.textContent = count;\n    });\n    \n    resetBtn.addEventListener(\'click\', () => {\n      count = 0;\n      countDisplay.textContent = count;\n    });\n  </script>\n</body>\n</html>',
                    hints: ['Use getElementById() to select elements', 'Use addEventListener() to handle button clicks', 'Update the textContent of the count display']
                  }
                ]
              },
              {
                id: 'js-events',
                title: 'Event Handling',
                content: 'Events are actions that happen in the browser, such as clicks, key presses, mouse movements, and form submissions. JavaScript can listen for these events and respond with appropriate actions, making web pages interactive and responsive to user input.',
                codeExamples: [
                  {
                    language: 'javascript',
                    code: '// Click event\ndocument.getElementById(\'myButton\').addEventListener(\'click\', function() {\n  alert(\'Button clicked!\');\n});\n\n// Mouse events\ndocument.getElementById(\'myDiv\').addEventListener(\'mouseover\', function() {\n  this.style.backgroundColor = \'yellow\';\n});\n\ndocument.getElementById(\'myDiv\').addEventListener(\'mouseout\', function() {\n  this.style.backgroundColor = \'white\';\n});\n\n// Keyboard events\ndocument.addEventListener(\'keydown\', function(event) {\n  console.log(\'Key pressed:\', event.key);\n});\n\n// Form events\ndocument.getElementById(\'myForm\').addEventListener(\'submit\', function(event) {\n  event.preventDefault(); // Prevent form submission\n  console.log(\'Form submitted!\');\n});',
                    explanation: 'Different types of events and how to handle them'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'js-events-exercise',
                    title: 'Color Changer',
                    description: 'Create a page that changes background color when different keys are pressed.',
                    starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Color Changer</title>\n  <style>\n    body { transition: background-color 0.3s; }\n    h1 { text-align: center; padding: 50px; }\n  </style>\n</head>\n<body>\n  <h1>Press R, G, B, or Y to change background color</h1>\n  \n  <script>\n    // Your JavaScript code here\n  </script>\n</body>\n</html>',
                    solution: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Color Changer</title>\n  <style>\n    body { transition: background-color 0.3s; }\n    h1 { text-align: center; padding: 50px; }\n  </style>\n</head>\n<body>\n  <h1>Press R, G, B, or Y to change background color</h1>\n  \n  <script>\n    document.addEventListener(\'keydown\', function(event) {\n      const key = event.key.toLowerCase();\n      \n      switch(key) {\n        case \'r\':\n          document.body.style.backgroundColor = \'red\';\n          break;\n        case \'g\':\n          document.body.style.backgroundColor = \'green\';\n          break;\n        case \'b\':\n          document.body.style.backgroundColor = \'blue\';\n          break;\n        case \'y\':\n          document.body.style.backgroundColor = \'yellow\';\n          break;\n        default:\n          document.body.style.backgroundColor = \'white\';\n      }\n    });\n  </script>\n</body>\n</html>',
                    hints: ['Use addEventListener() with "keydown" event', 'Check event.key to determine which key was pressed', 'Use toLowerCase() to handle both uppercase and lowercase']
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'html',
    name: 'HTML',
    description: 'The foundation of web pages - structure and content',
    category: 'web-development',
    difficulty: 'beginner',
    icon: '📄',
    color: 'bg-orange-500',
    roadmap: [
      {
        level: 'beginner',
        topics: [
          {
            id: 'html-basics',
            title: 'HTML Fundamentals',
            description: 'Learn the building blocks of web pages with HTML',
            lessons: [
              {
                id: 'what-is-html',
                title: 'What is HTML?',
                content: 'HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure and content of a webpage using elements and tags. HTML elements are represented by tags, which are written using angle brackets. HTML tags normally come in pairs like `<p>` and `</p>`, although some tags represent empty elements like `<img>`. HTML is the foundation of all websites and works together with CSS and JavaScript to create modern web applications.',
                codeExamples: [
                  {
                    language: 'html',
                    code: '<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Web Page</title>\n</head>\n<body>\n  <h1>Welcome to My Website</h1>\n  <p>This is my first paragraph.</p>\n</body>\n</html>',
                    explanation: 'Basic HTML document structure with essential tags'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'html-first-page',
                    title: 'Create Your First HTML Page',
                    description: 'Create a basic HTML page with a heading and a paragraph about yourself.',
                    starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  <title>About Me</title>\n</head>\n<body>\n  <!-- Add your name as a heading -->\n  \n  <!-- Add a paragraph about yourself -->\n  \n</body>\n</html>',
                    solution: '<!DOCTYPE html>\n<html>\n<head>\n  <title>About Me</title>\n</head>\n<body>\n  <!-- Add your name as a heading -->\n  <h1>John Doe</h1>\n  \n  <!-- Add a paragraph about yourself -->\n  <p>I am learning web development and excited to create amazing websites!</p>\n  \n</body>\n</html>',
                    hints: ['Use <h1> for the main heading', 'Use <p> for paragraphs', 'Place content between opening and closing tags']
                  }
                ]
              },
              {
                id: 'html-text-elements',
                title: 'Text Elements and Formatting',
                content: 'HTML provides various elements for formatting and structuring text content. These include headings (h1-h6), paragraphs, line breaks, and text formatting elements like bold, italic, underline, and more. Understanding these elements helps create well-structured and readable content.',
                codeExamples: [
                  {
                    language: 'html',
                    code: '<h1>Main Title</h1>\n<h2>Subtitle</h2>\n<h3>Section Title</h3>\n\n<p>This is a regular paragraph with <strong>bold text</strong>, <em>italic text</em>, and <u>underlined text</u>.</p>\n\n<p>You can also use <mark>highlighted text</mark>, <small>small text</small>, and <del>deleted text</del>.</p>\n\n<p>For line breaks:<br>First line<br>Second line</p>\n\n<blockquote>\n  This is a blockquote for quoted text.\n</blockquote>',
                    explanation: 'Various HTML elements for text formatting and structure'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'html-text-formatting',
                    title: 'Format a Blog Post',
                    description: 'Create a blog post with proper heading hierarchy and text formatting.',
                    starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  <title>My Blog Post</title>\n</head>\n<body>\n  <!-- Add a main title for the blog post -->\n  \n  <!-- Add a subtitle -->\n  \n  <!-- Add a paragraph with some formatted text -->\n  \n  <!-- Add a blockquote -->\n  \n</body>\n</html>',
                    solution: '<!DOCTYPE html>\n<html>\n<head>\n  <title>My Blog Post</title>\n</head>\n<body>\n  <!-- Add a main title for the blog post -->\n  <h1>My Journey into Web Development</h1>\n  \n  <!-- Add a subtitle -->\n  <h2>Getting Started with HTML</h2>\n  \n  <!-- Add a paragraph with some formatted text -->\n  <p>Today I learned about <strong>HTML elements</strong> and how to create <em>beautiful web pages</em>. It\'s <mark>exciting</mark> to see my code come to life!</p>\n  \n  <!-- Add a blockquote -->\n  <blockquote>\n    "The best way to learn is by doing." - Anonymous Developer\n  </blockquote>\n  \n</body>\n</html>',
                    hints: ['Use <h1> for the main title and <h2> for subtitle', 'Use <strong> for important text and <em> for emphasis', 'Use <blockquote> for quotes']
                  }
                ]
              },
              {
                id: 'html-lists',
                title: 'Lists',
                content: 'HTML supports three types of lists: unordered lists (bullet points), ordered lists (numbered), and description lists. Lists are essential for organizing content in a structured way and improving readability.',
                codeExamples: [
                  {
                    language: 'html',
                    code: '<!-- Unordered List -->\n<h3>My Favorite Fruits</h3>\n<ul>\n  <li>Apple</li>\n  <li>Banana</li>\n  <li>Orange</li>\n</ul>\n\n<!-- Ordered List -->\n<h3>Steps to Learn HTML</h3>\n<ol>\n  <li>Learn basic tags</li>\n  <li>Practice with examples</li>\n  <li>Build your first website</li>\n</ol>\n\n<!-- Description List -->\n<h3>HTML Terms</h3>\n<dl>\n  <dt>HTML</dt>\n  <dd>HyperText Markup Language</dd>\n  <dt>CSS</dt>\n  <dd>Cascading Style Sheets</dd>\n</dl>',
                    explanation: 'Different types of lists in HTML and their usage'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'html-lists-exercise',
                    title: 'Create a Recipe',
                    description: 'Create a recipe page with ingredients list and numbered steps.',
                    starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Recipe</title>\n</head>\n<body>\n  <h1>Simple Sandwich Recipe</h1>\n  \n  <h2>Ingredients:</h2>\n  <!-- Add an unordered list for ingredients -->\n  \n  <h2>Instructions:</h2>\n  <!-- Add an ordered list for instructions -->\n  \n</body>\n</html>',
                    solution: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Recipe</title>\n</head>\n<body>\n  <h1>Simple Sandwich Recipe</h1>\n  \n  <h2>Ingredients:</h2>\n  <!-- Add an unordered list for ingredients -->\n  <ul>\n    <li>2 slices of bread</li>\n    <li>3 slices of cheese</li>\n    <li>2 slices of tomato</li>\n    <li>Lettuce leaves</li>\n    <li>Butter or mayonnaise</li>\n  </ul>\n  \n  <h2>Instructions:</h2>\n  <!-- Add an ordered list for instructions -->\n  <ol>\n    <li>Toast the bread slices</li>\n    <li>Spread butter on one side of each slice</li>\n    <li>Add cheese to one slice</li>\n    <li>Add tomato and lettuce</li>\n    <li>Cover with the second slice</li>\n  </ol>\n  \n</body>\n</html>',
                    hints: ['Use <ul> for unordered (bulleted) lists', 'Use <ol> for ordered (numbered) lists', 'Each list item should be wrapped in <li> tags']
                  }
                ]
              }
            ]
          },
          {
            id: 'html-links-media',
            title: 'Links and Media',
            description: 'Learn how to add links, images, and other media to your web pages',
            lessons: [
              {
                id: 'html-links',
                title: 'Links and Navigation',
                content: 'Links are what make the web interconnected. HTML links are created with the `<a>` (anchor) tag and can connect to other pages, sections within the same page, email addresses, or files. Understanding links is crucial for creating navigable websites.',
                codeExamples: [
                  {
                    language: 'html',
                    code: '<!-- External Link -->\n<a href="https://www.google.com">Visit Google</a>\n\n<!-- Internal Link -->\n<a href="about.html">About Us</a>\n\n<!-- Link to Section -->\n<a href="#section1">Go to Section 1</a>\n\n<!-- Email Link -->\n<a href="mailto:example@email.com">Send Email</a>\n\n<!-- Link opening in new tab -->\n<a href="https://www.example.com" target="_blank">Open in New Tab</a>\n\n<!-- Section to link to -->\n<section id="section1">\n  <h2>Section 1</h2>\n  <p>This is section 1 content.</p>\n</section>',
                    explanation: 'Different types of links and their attributes'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'html-links-exercise',
                    title: 'Create a Navigation Menu',
                    description: 'Create a simple navigation menu with links to different sections.',
                    starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Navigation Demo</title>\n</head>\n<body>\n  <nav>\n    <!-- Add navigation links here -->\n    <a href="#home">Home</a>\n    <a href="#about">About</a>\n    <a href="#contact">Contact</a>\n  </nav>\n  \n  <!-- Add sections that the links point to -->\n  \n</body>\n</html>',
                    solution: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Navigation Demo</title>\n</head>\n<body>\n  <nav>\n    <!-- Add navigation links here -->\n    <a href="#home">Home</a> |\n    <a href="#about">About</a> |\n    <a href="#contact">Contact</a>\n  </nav>\n  \n  <!-- Add sections that the links point to -->\n  <section id="home">\n    <h2>Home</h2>\n    <p>Welcome to our website!</p>\n  </section>\n  \n  <section id="about">\n    <h2>About</h2>\n    <p>Learn more about us.</p>\n  </section>\n  \n  <section id="contact">\n    <h2>Contact</h2>\n    <p>Get in touch with us.</p>\n  </section>\n  \n</body>\n</html>',
                    hints: ['Use href="#" to link to sections with matching id', 'Add separators like | between links', 'Each section needs a unique id attribute']
                  }
                ]
              },
              {
                id: 'html-images',
                title: 'Images and Media',
                content: 'Images make web pages visually appealing and help convey information. HTML uses the `<img>` tag to display images, and supports various image formats like JPEG, PNG, GIF, and SVG. Understanding image attributes and optimization is important for web performance.',
                codeExamples: [
                  {
                    language: 'html',
                    code: '<!-- Basic Image -->\n<img src="image.jpg" alt="Description of image">\n\n<!-- Image with dimensions -->\n<img src="photo.jpg" alt="A beautiful sunset" width="300" height="200">\n\n<!-- Responsive Image -->\n<img src="responsive.jpg" alt="Responsive image" style="max-width: 100%; height: auto;">\n\n<!-- Image as link -->\n<a href="https://www.example.com">\n  <img src="logo.png" alt="Company Logo">\n</a>\n\n<!-- Figure with caption -->\n<figure>\n  <img src="diagram.png" alt="Process diagram">\n  <figcaption>Figure 1: Our development process</figcaption>\n</figure>',
                    explanation: 'Different ways to include images in HTML'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'html-images-exercise',
                    title: 'Create an Image Gallery',
                    description: 'Create a simple image gallery with captions.',
                    starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Image Gallery</title>\n</head>\n<body>\n  <h1>My Photo Gallery</h1>\n  \n  <!-- Add images with captions using figure and figcaption -->\n  \n</body>\n</html>',
                    solution: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Image Gallery</title>\n</head>\n<body>\n  <h1>My Photo Gallery</h1>\n  \n  <!-- Add images with captions using figure and figcaption -->\n  <figure>\n    <img src="https://via.placeholder.com/300x200?text=Nature" alt="Nature scene" width="300">\n    <figcaption>Beautiful nature landscape</figcaption>\n  </figure>\n  \n  <figure>\n    <img src="https://via.placeholder.com/300x200?text=City" alt="City view" width="300">\n    <figcaption>Urban cityscape</figcaption>\n  </figure>\n  \n  <figure>\n    <img src="https://via.placeholder.com/300x200?text=Ocean" alt="Ocean view" width="300">\n    <figcaption>Peaceful ocean scene</figcaption>\n  </figure>\n  \n</body>\n</html>',
                    hints: ['Use <figure> to group images with captions', 'Use <figcaption> for image descriptions', 'Always include alt text for accessibility', 'Use placeholder images for testing']
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        level: 'intermediate',
        topics: [
          {
            id: 'html-forms',
            title: 'Forms and Input',
            description: 'Create interactive forms to collect user input',
            lessons: [
              {
                id: 'html-form-basics',
                title: 'Form Elements',
                content: 'HTML forms are essential for collecting user input on websites. Forms contain various input elements like text fields, checkboxes, radio buttons, dropdowns, and submit buttons. Understanding form structure and validation is crucial for creating interactive web applications.',
                codeExamples: [
                  {
                    language: 'html',
                    code: '<form action="/submit" method="post">\n  <!-- Text Input -->\n  <label for="name">Name:</label>\n  <input type="text" id="name" name="name" required>\n  \n  <!-- Email Input -->\n  <label for="email">Email:</label>\n  <input type="email" id="email" name="email" required>\n  \n  <!-- Password Input -->\n  <label for="password">Password:</label>\n  <input type="password" id="password" name="password" required>\n  \n  <!-- Radio Buttons -->\n  <fieldset>\n    <legend>Gender:</legend>\n    <input type="radio" id="male" name="gender" value="male">\n    <label for="male">Male</label>\n    <input type="radio" id="female" name="gender" value="female">\n    <label for="female">Female</label>\n  </fieldset>\n  \n  <!-- Checkboxes -->\n  <input type="checkbox" id="newsletter" name="newsletter">\n  <label for="newsletter">Subscribe to newsletter</label>\n  \n  <!-- Submit Button -->\n  <button type="submit">Submit</button>\n</form>',
                    explanation: 'Various form input elements and their structure'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'html-form-exercise',
                    title: 'Create a Contact Form',
                    description: 'Create a contact form with name, email, and message fields.',
                    starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Contact Form</title>\n</head>\n<body>\n  <h1>Contact Us</h1>\n  \n  <form>\n    <!-- Add form fields for name, email, and message -->\n    \n    <!-- Add a submit button -->\n    \n  </form>\n  \n</body>\n</html>',
                    solution: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Contact Form</title>\n</head>\n<body>\n  <h1>Contact Us</h1>\n  \n  <form>\n    <!-- Add form fields for name, email, and message -->\n    <div>\n      <label for="name">Name:</label><br>\n      <input type="text" id="name" name="name" required>\n    </div>\n    \n    <div>\n      <label for="email">Email:</label><br>\n      <input type="email" id="email" name="email" required>\n    </div>\n    \n    <div>\n      <label for="message">Message:</label><br>\n      <textarea id="message" name="message" rows="4" cols="50" required></textarea>\n    </div>\n    \n    <!-- Add a submit button -->\n    <button type="submit">Send Message</button>\n    \n  </form>\n  \n</body>\n</html>',
                    hints: ['Use <label> for form field labels', 'Use appropriate input types (text, email, textarea)', 'Add required attribute for required fields', 'Use <button type="submit"> for form submission']
                  }
                ]
              }
            ]
          },
          {
            id: 'html-semantics',
            title: 'Semantic HTML',
            description: 'Learn modern semantic HTML5 elements for better structure and accessibility',
            lessons: [
              {
                id: 'html5-semantic',
                title: 'Semantic Elements',
                content: 'Semantic HTML5 elements provide meaning to the web page structure, making it more accessible and SEO-friendly. Elements like `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` describe their content and purpose, improving both user experience and search engine optimization.',
                codeExamples: [
                  {
                    language: 'html',
                    code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Semantic HTML Example</title>\n</head>\n<body>\n  <header>\n    <h1>Website Title</h1>\n    <nav>\n      <ul>\n        <li><a href="#home">Home</a></li>\n        <li><a href="#about">About</a></li>\n        <li><a href="#contact">Contact</a></li>\n      </ul>\n    </nav>\n  </header>\n  \n  <main>\n    <section id="home">\n      <article>\n        <h2>Article Title</h2>\n        <p>Article content goes here...</p>\n      </article>\n    </section>\n    \n    <aside>\n      <h3>Sidebar</h3>\n      <p>Additional content</p>\n    </aside>\n  </main>\n  \n  <footer>\n    <p>&copy; 2024 Your Website. All rights reserved.</p>\n  </footer>\n</body>\n</html>',
                    explanation: 'Semantic HTML5 structure with proper element usage'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'html-semantic-exercise',
                    title: 'Convert to Semantic HTML',
                    description: 'Convert a div-based layout to use semantic HTML5 elements.',
                    starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Blog Layout</title>\n</head>\n<body>\n  <div class="header">\n    <h1>My Blog</h1>\n  </div>\n  \n  <div class="content">\n    <div class="post">\n      <h2>First Post</h2>\n      <p>This is my first blog post.</p>\n    </div>\n  </div>\n  \n  <div class="sidebar">\n    <h3>About Me</h3>\n    <p>I am a web developer.</p>\n  </div>\n  \n  <div class="footer">\n    <p>Copyright 2024</p>\n  </div>\n</body>\n</html>',
                    solution: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Blog Layout</title>\n</head>\n<body>\n  <header>\n    <h1>My Blog</h1>\n  </header>\n  \n  <main>\n    <article>\n      <h2>First Post</h2>\n      <p>This is my first blog post.</p>\n    </article>\n  </main>\n  \n  <aside>\n    <h3>About Me</h3>\n    <p>I am a web developer.</p>\n  </aside>\n  \n  <footer>\n    <p>Copyright 2024</p>\n  </footer>\n</body>\n</html>',
                    hints: ['Replace div.header with <header>', 'Replace div.content with <main>', 'Replace div.post with <article>', 'Replace div.sidebar with <aside>', 'Replace div.footer with <footer>']
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'css',
    name: 'CSS',
    description: 'Style and layout for web pages',
    category: 'web-development',
    difficulty: 'beginner',
    icon: '🎨',
    color: 'bg-blue-600',
    roadmap: [
      {
        level: 'beginner',
        topics: [
          {
            id: 'css-basics',
            title: 'CSS Fundamentals',
            description: 'Learn the basics of styling web pages with CSS',
            lessons: [
              {
                id: 'what-is-css',
                title: 'What is CSS?',
                content: 'CSS (Cascading Style Sheets) is a stylesheet language used to describe the presentation of HTML documents. CSS controls the layout, colors, fonts, spacing, and overall visual appearance of web pages. It separates content (HTML) from presentation (CSS), making websites easier to maintain and more flexible. CSS works with HTML elements through selectors, properties, and values, allowing developers to create beautiful and responsive designs.',
                codeExamples: [
                  {
                    language: 'css',
                    code: '/* CSS Comment */\n\n/* Selector */\nh1 {\n  color: blue;          /* Property: Value */\n  font-size: 24px;\n  text-align: center;\n}\n\n/* Multiple selectors */\np, li {\n  line-height: 1.6;\n  margin: 10px 0;\n}\n\n/* Class selector */\n.highlight {\n  background-color: yellow;\n  font-weight: bold;\n}\n\n/* ID selector */\n#main-title {\n  color: navy;\n  text-decoration: underline;\n}',
                    explanation: 'Basic CSS syntax with selectors, properties, and values'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'css-first-styles',
                    title: 'Style Your First Page',
                    description: 'Add CSS styles to make headings blue and paragraphs have larger text.',
                    starterCode: '/* Add styles for h1 headings */\nh1 {\n  \n}\n\n/* Add styles for paragraphs */\np {\n  \n}',
                    solution: '/* Add styles for h1 headings */\nh1 {\n  color: blue;\n  text-align: center;\n}\n\n/* Add styles for paragraphs */\np {\n  font-size: 18px;\n  line-height: 1.5;\n}',
                    hints: ['Use color property to change text color', 'Use text-align to center text', 'Use font-size to make text larger', 'Use line-height for better readability']
                  }
                ]
              },
              {
                id: 'css-selectors',
                title: 'CSS Selectors',
                content: 'CSS selectors are patterns used to select and style HTML elements. Understanding selectors is fundamental to writing effective CSS. There are various types of selectors including element selectors, class selectors, ID selectors, attribute selectors, and pseudo-classes. Each selector type has different specificity and use cases.',
                codeExamples: [
                  {
                    language: 'css',
                    code: '/* Element selector */\nbutton {\n  background-color: #4CAF50;\n  color: white;\n  padding: 10px 20px;\n  border: none;\n  border-radius: 4px;\n}\n\n/* Class selector */\n.btn-primary {\n  background-color: #007bff;\n}\n\n.btn-secondary {\n  background-color: #6c757d;\n}\n\n/* ID selector */\n#submit-btn {\n  font-weight: bold;\n  font-size: 16px;\n}\n\n/* Descendant selector */\nnav ul li {\n  display: inline-block;\n  margin-right: 20px;\n}\n\n/* Child selector */\nul > li {\n  list-style-type: none;\n}\n\n/* Pseudo-class */\na:hover {\n  color: red;\n}\n\na:visited {\n  color: purple;\n}\n\n:first-child {\n  font-weight: bold;\n}',
                    explanation: 'Different types of CSS selectors and their usage'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'css-selectors-exercise',
                    title: 'Style a Navigation Menu',
                    description: 'Use different selectors to style a navigation menu.',
                    starterCode: '.navbar {\n  /* Style the navigation container */\n  background-color: \n  padding: \n}\n\n.navbar a {\n  /* Style all links in navigation */\n  color: \n  text-decoration: \n  padding: \n}\n\n.navbar a:hover {\n  /* Style links when hovered */\n  background-color: \n  color: \n}\n\n.navbar .active {\n  /* Style the active link */\n  background-color: \n  color: \n}',
                    solution: '.navbar {\n  /* Style the navigation container */\n  background-color: #333;\n  padding: 10px 20px;\n}\n\n.navbar a {\n  /* Style all links in navigation */\n  color: white;\n  text-decoration: none;\n  padding: 10px 15px;\n  display: inline-block;\n}\n\n.navbar a:hover {\n  /* Style links when hovered */\n  background-color: #555;\n  color: #fff;\n}\n\n.navbar .active {\n  /* Style the active link */\n  background-color: #007bff;\n  color: white;\n}',
                    hints: ['Use background-color for navigation background', 'Remove underline with text-decoration: none', 'Add padding for spacing', 'Use :hover pseudo-class for hover effects']
                  }
                ]
              },
              {
                id: 'css-colors-text',
                title: 'Colors and Typography',
                content: 'CSS provides various ways to specify colors and control typography. You can use color names, hexadecimal values, RGB, RGBA, HSL, and HSLA for colors. Typography properties allow you to control font families, sizes, weights, styles, and spacing to create readable and visually appealing text.',
                codeExamples: [
                  {
                    language: 'css',
                    code: '/* Color formats */\n.color-examples {\n  /* Color names */\n  color: red;\n  \n  /* Hexadecimal */\n  background-color: #ff0000;\n  \n  /* RGB */\n  border-color: rgb(255, 0, 0);\n  \n  /* RGBA (with transparency) */\n  box-shadow: 0 0 10px rgba(255, 0, 0, 0.5);\n  \n  /* HSL */\n  outline-color: hsl(0, 100%, 50%);\n  \n  /* HSLA (with transparency) */\n  text-shadow: 2px 2px 4px hsla(0, 100%, 50%, 0.3);\n}\n\n/* Typography */\n.typography {\n  font-family: \'Arial\', sans-serif;\n  font-size: 16px;\n  font-weight: bold;\n  font-style: italic;\n  line-height: 1.5;\n  letter-spacing: 1px;\n  word-spacing: 2px;\n  text-transform: uppercase;\n  text-decoration: underline;\n  text-align: center;\n}',
                    explanation: 'Different color formats and typography properties in CSS'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'css-typography-exercise',
                    title: 'Style Article Text',
                    description: 'Create beautiful typography for an article with proper colors and spacing.',
                    starterCode: '.article h2 {\n  /* Style article headings */\n  font-family: \n  color: \n  font-size: \n}\n\n.article p {\n  /* Style article paragraphs */\n  font-family: \n  line-height: \n  color: \n  font-size: \n}',
                    solution: '.article h2 {\n  /* Style article headings */\n  font-family: \'Georgia\', serif;\n  color: #333;\n  font-size: 28px;\n  margin-bottom: 15px;\n}\n\n.article p {\n  /* Style article paragraphs */\n  font-family: \'Arial\', sans-serif;\n  line-height: 1.6;\n  color: #666;\n  font-size: 16px;\n  margin-bottom: 20px;\n}',
                    hints: ['Use serif fonts for headings', 'Use sans-serif for body text', 'Line height 1.5-1.6 is good for readability', 'Use dark gray (#333, #666) instead of pure black']
                  }
                ]
              }
            ]
          },
          {
            id: 'css-box-model',
            title: 'Box Model and Layout',
            description: 'Understanding the CSS box model and basic layout techniques',
            lessons: [
              {
                id: 'css-box-model',
                title: 'CSS Box Model',
                content: 'The CSS box model is fundamental to understanding how elements are displayed and how they interact with each other. Every HTML element is essentially a rectangular box consisting of content, padding, border, and margin. Understanding the box model is crucial for creating layouts and controlling spacing between elements.',
                codeExamples: [
                  {
                    language: 'css',
                    code: '.box-example {\n  /* Content area */\n  width: 200px;\n  height: 100px;\n  \n  /* Padding - space inside the element */\n  padding: 20px;\n  padding-top: 10px;\n  padding-right: 15px;\n  padding-bottom: 10px;\n  padding-left: 15px;\n  \n  /* Border - goes around padding and content */\n  border: 2px solid #333;\n  border-width: 2px;\n  border-style: solid;\n  border-color: #333;\n  \n  /* Margin - space outside the element */\n  margin: 10px;\n  margin-top: 5px;\n  margin-right: auto;\n  margin-bottom: 5px;\n  margin-left: auto;\n}\n\n/* Box sizing */\n.modern-box {\n  box-sizing: border-box; /* Includes padding and border in width/height */\n  width: 300px;\n  padding: 20px;\n  border: 5px solid blue;\n  /* Total width remains 300px */\n}',
                    explanation: 'CSS box model components and box-sizing property'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'css-box-model-exercise',
                    title: 'Create a Card Component',
                    description: 'Create a card with proper padding, border, and margin using the box model.',
                    starterCode: '.card {\n  width: 300px;\n  \n  /* Add padding, border, and margin */\n  padding: \n  border: \n  margin: \n  \n  /* Add background color */\n  background-color: \n}',
                    solution: '.card {\n  width: 300px;\n  \n  /* Add padding, border, and margin */\n  padding: 20px;\n  border: 1px solid #ddd;\n  margin: 15px;\n  \n  /* Add background color */\n  background-color: #f9f9f9;\n  \n  /* Optional: Add rounded corners */\n  border-radius: 8px;\n  \n  /* Optional: Add shadow */\n  box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n}',
                    hints: ['Use padding for internal spacing (15-25px)', 'Use border for edges (1px solid #ddd)', 'Use margin for external spacing (10-20px)', 'Use light background colors for cards']
                  }
                ]
              },
              {
                id: 'css-positioning',
                title: 'Positioning and Display',
                content: 'CSS positioning and display properties control how elements are laid out on the page. The display property determines how an element is shown (block, inline, inline-block, none, etc.), while positioning properties (static, relative, absolute, fixed, sticky) control where elements appear in relation to other elements.',
                codeExamples: [
                  {
                    language: 'css',
                    code: '/* Display properties */\n.block-element {\n  display: block;\n  /* Takes full width, starts on new line */\n}\n\n.inline-element {\n  display: inline;\n  /* Flows with text, no width/height */\n}\n\n.inline-block {\n  display: inline-block;\n  /* Flows with text but has width/height */\n}\n\n/* Positioning */\n.relative-position {\n  position: relative;\n  top: 10px;\n  left: 20px;\n  /* Positioned relative to its normal position */\n}\n\n.absolute-position {\n  position: absolute;\n  top: 50px;\n  right: 30px;\n  /* Positioned relative to nearest positioned ancestor */\n}\n\n.fixed-position {\n  position: fixed;\n  bottom: 20px;\n  right: 20px;\n  /* Positioned relative to viewport, stays in place when scrolling */\n}\n\n.sticky-position {\n  position: sticky;\n  top: 0;\n  /* Sticks to top when scrolling to that position */\n}',
                    explanation: 'Different display and positioning values in CSS'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'css-positioning-exercise',
                    title: 'Create a Sticky Header',
                    description: 'Create a header that stays at the top of the page when scrolling.',
                    starterCode: '.header {\n  /* Make the header sticky */\n  position: \n  top: \n  \n  /* Style the header */\n  background-color: \n  padding: \n  width: \n  z-index: \n}',
                    solution: '.header {\n  /* Make the header sticky */\n  position: sticky;\n  top: 0;\n  \n  /* Style the header */\n  background-color: white;\n  padding: 15px 0;\n  width: 100%;\n  z-index: 1000;\n  \n  /* Optional: Add shadow for depth */\n  box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n}',
                    hints: ['Use position: sticky for sticky headers', 'Set top: 0 to stick to the top', 'Use z-index to ensure header stays above content', 'Add background color to prevent content showing through']
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        level: 'intermediate',
        topics: [
          {
            id: 'css-flexbox',
            title: 'Flexbox Layout',
            description: 'Modern flexible box layout for creating responsive designs',
            lessons: [
              {
                id: 'css-flexbox-basics',
                title: 'Flexbox Fundamentals',
                content: 'Flexbox (Flexible Box Layout) is a powerful CSS layout model that makes it easier to design flexible responsive layout structures. Flexbox provides an efficient way to arrange, distribute, and align elements in a container, even when their size is unknown or dynamic. It\'s perfect for creating navigation bars, card layouts, and centering content.',
                codeExamples: [
                  {
                    language: 'css',
                    code: '/* Flex container */\n.flex-container {\n  display: flex;\n  \n  /* Main axis alignment */\n  justify-content: center; /* flex-start, flex-end, center, space-between, space-around, space-evenly */\n  \n  /* Cross axis alignment */\n  align-items: center; /* flex-start, flex-end, center, stretch, baseline */\n  \n  /* Direction */\n  flex-direction: row; /* row, column, row-reverse, column-reverse */\n  \n  /* Wrapping */\n  flex-wrap: wrap; /* nowrap, wrap, wrap-reverse */\n  \n  /* Gap between items */\n  gap: 20px;\n}\n\n/* Flex items */\n.flex-item {\n  flex: 1; /* flex-grow, flex-shrink, flex-basis */\n  flex-grow: 1;\n  flex-shrink: 1;\n  flex-basis: auto;\n  \n  /* Individual item alignment */\n  align-self: flex-start; /* auto, flex-start, flex-end, center, baseline, stretch */\n  \n  /* Order */\n  order: 1; /* Changes visual order */\n}',
                    explanation: 'Flexbox container and item properties'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'css-flexbox-exercise',
                    title: 'Create a Flexbox Navigation',
                    description: 'Create a responsive navigation bar using flexbox.',
                    starterCode: '.navbar {\n  display: flex;\n  \n  /* Add flexbox properties */\n  justify-content: \n  align-items: \n  \n  /* Style the navbar */\n  background-color: \n  padding: \n}\n\n.navbar .logo {\n  /* Style the logo */\n  margin-right: \n}\n\n.navbar .nav-links {\n  display: flex;\n  gap: \n}\n\n.navbar .nav-links a {\n  text-decoration: none;\n  color: \n  padding: \n}',
                    solution: '.navbar {\n  display: flex;\n  \n  /* Add flexbox properties */\n  justify-content: space-between;\n  align-items: center;\n  \n  /* Style the navbar */\n  background-color: #333;\n  padding: 10px 20px;\n}\n\n.navbar .logo {\n  /* Style the logo */\n  margin-right: auto;\n  color: white;\n  font-weight: bold;\n}\n\n.navbar .nav-links {\n  display: flex;\n  gap: 20px;\n}\n\n.navbar .nav-links a {\n  text-decoration: none;\n  color: white;\n  padding: 5px 10px;\n  transition: color 0.3s;\n}\n\n.navbar .nav-links a:hover {\n  color: #007bff;\n}',
                    hints: ['Use justify-content: space-between for logo and links', 'Use align-items: center for vertical alignment', 'Use gap for spacing between links', 'Add hover effects for better UX']
                  }
                ]
              }
            ]
          },
          {
            id: 'css-grid',
            title: 'CSS Grid Layout',
            description: 'Two-dimensional grid system for complex layouts',
            lessons: [
              {
                id: 'css-grid-basics',
                title: 'Grid Fundamentals',
                content: 'CSS Grid Layout is a two-dimensional layout system that gives us the ability to control both rows and columns, making it incredibly powerful for creating complex, responsive layouts. Unlike flexbox which is primarily one-dimensional, grid can handle both dimensions simultaneously, making it perfect for overall page layouts, card grids, and complex component structures.',
                codeExamples: [
                  {
                    language: 'css',
                    code: '/* Grid container */\n.grid-container {\n  display: grid;\n  \n  /* Define columns and rows */\n  grid-template-columns: 1fr 2fr 1fr; /* Fractional units */\n  grid-template-rows: auto 1fr auto;\n  \n  /* Alternative column definitions */\n  grid-template-columns: repeat(3, 1fr); /* Repeat 3 times */\n  grid-template-columns: 200px 1fr 100px; /* Fixed and flexible */\n  \n  /* Gaps */\n  gap: 20px;\n  grid-gap: 20px; /* Older syntax */\n  \n  /* Areas */\n  grid-template-areas: \n    "header header header"\n    "sidebar main aside"\n    "footer footer footer";\n}\n\n/* Grid items */\n.grid-item {\n  grid-column: 1 / 3; /* From column 1 to 3 */\n  grid-row: 2 / 4; /* From row 2 to 4 */\n  \n  /* Using areas */\n  grid-area: header; /* Name of the area */\n  \n  /* Alignment */\n  justify-self: center; /* Within grid cell */\n  align-self: center;\n}',
                    explanation: 'CSS Grid container and item properties'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'css-grid-exercise',
                    title: 'Create a Grid Layout',
                    description: 'Create a basic webpage layout using CSS Grid with header, main content, sidebar, and footer.',
                    starterCode: '.page-layout {\n  display: grid;\n  \n  /* Define grid template areas */\n  grid-template-areas: \n    "header header"\n    "sidebar main"\n    "footer footer";\n    \n  /* Define columns and rows */\n  grid-template-columns: \n  grid-template-rows: \n  \n  gap: 20px;\n  min-height: 100vh;\n}\n\n.header { grid-area: header; }\n.sidebar { grid-area: sidebar; }\n.main { grid-area: main; }\n.footer { grid-area: footer; }',
                    solution: '.page-layout {\n  display: grid;\n  \n  /* Define grid template areas */\n  grid-template-areas: \n    "header header"\n    "sidebar main"\n    "footer footer";\n    \n  /* Define columns and rows */\n  grid-template-columns: 250px 1fr;\n  grid-template-rows: auto 1fr auto;\n  \n  gap: 20px;\n  min-height: 100vh;\n  padding: 20px;\n}\n\n.header { \n  grid-area: header; \n  background-color: #f8f9fa;\n  padding: 20px;\n}\n.sidebar { \n  grid-area: sidebar; \n  background-color: #e9ecef;\n  padding: 20px;\n}\n.main { \n  grid-area: main; \n  background-color: #ffffff;\n  padding: 20px;\n}\n.footer { \n  grid-area: footer; \n  background-color: #f8f9fa;\n  padding: 20px;\n}',
                    hints: ['Use fixed width for sidebar (200-300px)', 'Use 1fr for main content area', 'Use auto for header/footer height', 'Use gap for spacing between grid items']
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'java',
    name: 'Java',
    description: 'Enterprise-grade programming language for building robust applications',
    category: 'programming-fundamentals',
    difficulty: 'intermediate',
    icon: '☕',
    color: 'bg-red-600',
    roadmap: [
      {
        level: 'beginner',
        topics: [
          {
            id: 'java-basics',
            title: 'Java Fundamentals',
            description: 'Learn the basics of Java programming language',
            lessons: [
              {
                id: 'what-is-java',
                title: 'What is Java?',
                content: 'Java is a high-level, object-oriented programming language developed by Sun Microsystems (now Oracle) in 1995.',
                codeExamples: [
                  {
                    language: 'java',
                    code: 'public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}',
                    explanation: 'Basic Java program structure'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'java-hello-exercise',
                    title: 'Your First Java Program',
                    description: 'Create a Java program that prints your name.',
                    starterCode: 'public class Welcome {\n    public static void main(String[] args) {\n        System.out.println("Your Name");\n    }\n}',
                    solution: 'public class Welcome {\n    public static void main(String[] args) {\n        System.out.println("John Doe");\n    }\n}',
                    hints: ['Use System.out.println() to print text']
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'cpp',
    name: 'C++',
    description: 'High-performance systems programming language',
    category: 'programming-fundamentals',
    difficulty: 'advanced',
    icon: '⚡',
    color: 'bg-blue-700',
    roadmap: [
      {
        level: 'beginner',
        topics: [
          {
            id: 'cpp-basics',
            title: 'C++ Fundamentals',
            description: 'Learn the basics of C++ programming',
            lessons: [
              {
                id: 'what-is-cpp',
                title: 'What is C++?',
                content: 'C++ is a high-performance, general-purpose programming language created by Bjarne Stroustrup in 1985 as an extension of C.',
                codeExamples: [
                  {
                    language: 'cpp',
                    code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!" << endl;\n    return 0;\n}',
                    explanation: 'Basic C++ program structure'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'cpp-hello-exercise',
                    title: 'Personal Information',
                    description: 'Write a C++ program that displays your name.',
                    starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Your Name" << endl;\n    return 0;\n}',
                    solution: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "John Doe" << endl;\n    return 0;\n}',
                    hints: ['Include <iostream> for cout', 'Use cout << to output']
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'csharp',
    name: 'C#',
    description: 'Modern object-oriented language for .NET development',
    category: 'programming-fundamentals',
    difficulty: 'intermediate',
    icon: '🔷',
    color: 'bg-purple-600',
    roadmap: [
      {
        level: 'beginner',
        topics: [
          {
            id: 'csharp-basics',
            title: 'C# Fundamentals',
            description: 'Learn the basics of C# programming',
            lessons: [
              {
                id: 'what-is-csharp',
                title: 'What is C#?',
                content: 'C# (pronounced "C-sharp") is a modern, object-oriented programming language developed by Microsoft in 2000 as part of the .NET initiative.',
                codeExamples: [
                  {
                    language: 'csharp',
                    code: 'using System;\n\nclass Program {\n    static void Main(string[] args) {\n        Console.WriteLine("Hello, World!");\n    }\n}',
                    explanation: 'Basic C# program structure'
                  }
                ],
                practiceExercises: [
                  {
                    id: 'csharp-hello-exercise',
                    title: 'Personal Greeting',
                    description: 'Create a C# program that greets the user.',
                    starterCode: 'using System;\n\nclass Program {\n    static void Main(string[] args) {\n        Console.WriteLine("Hello, Your Name!");\n    }\n}',
                    solution: 'using System;\n\nclass Program {\n    static void Main(string[] args) {\n        Console.WriteLine("Hello, John Doe!");\n    }\n}',
                    hints: ['Use Console.WriteLine() for output', 'Use using System; for Console class']
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
