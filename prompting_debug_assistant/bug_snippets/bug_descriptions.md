# Bug Snippets – Descriptions

## Bug 1 – bug1.py

Intended Behavior: Calculate the average of a list of student scores and display the result.

Issue Type: Syntax Error.

Notes: The program contains a missing closing parenthesis in the print statement. This prevents Python from executing the code.

## Bug 2 – bug2.py

Intended Behavior: Calculate the final price of a product after applying a percentage discount.

Issue Type: Logical Error.

Notes: The program adds the discount amount to the original price instead of subtracting it. As a result, the final price is incorrect.

## Bug 3 – bug3.js

Intended Behavior: Receive a user object, retrieve the user's name, convert it to uppercase, and display a welcome message.

Issue Type: Runtime Exception.

Notes: The program attempts to access the name property of a null object, causing a TypeError during execution.

## Bug 4 – bug4.js

Intended Behavior: Print all numbers contained in an array.

Issue Type: Off-by-One Error.

Notes: The loop condition uses <= instead of <. This causes the loop to execute one extra time and attempt to access an array element that does not exist.

## Bug 5 – bug5.java

Intended Behavior: Store a person's age, calculate their age next year, and display both values.

Issue Type: Misuse of Data Types.

Notes: The program attempts to perform arithmetic between a String and an integer. Java does not allow this operation, resulting in a compilation error.