## Bug 1 – bug1.py
**Intended Behavior**: Take a list of student scores (`[85, 90, 78, 92, 88]`), calculate their average by summing all numbers and dividing by the total count (handling an empty list by returning `0`), and print the result (`The average score is: 86.6`).  
**Issue Type**: Syntax Error.  
**Notes**: The `print` statement in `main()` is missing a closing parenthesis `)`, which prevents Python from executing the code.

## Bug 2 – bug2.py
**Intended Behavior**: Calculate the final price of a product after applying a percentage discount (`20%` off `100`) by subtracting the discount amount (`20.0`) from the original price, and display the original price (`100`), discount (`20.0 %`), discount amount (`20.0`), and final price (`80.0`).  
**Issue Type**: Logical Error.  
**Notes**: The function adds `discount_amount` to `price` instead of subtracting it (`price + discount_amount`), returning `120.0` instead of `80.0`.

## Bug 3 – bug3.js
**Intended Behavior**: Receive a user object, retrieve the user's `name` property, convert it to uppercase, and print a welcome message (`Welcome, ALICE!`). Handle `null` inputs safely without crashing.  
**Issue Type**: Runtime Exception.  
**Notes**: Passing `null` (`user2`) to `getUserName()` attempts to read `user.name`, throwing a `TypeError` during execution.

## Bug 4 – bug4.js
**Intended Behavior**: Iterate through the `numbers` array (`[10, 20, 30, 40, 50]`) from index `0` to `numbers.length - 1`, print each index and value, and log the total count printed (`5`).  
**Issue Type**: Off-by-one Error.  
**Notes**: The loop condition uses `i <= numbers.length` instead of `i < numbers.length`, causing one extra iteration at index `5` that prints `undefined` and reports `Total printed: 6`.

## Bug 5 – bug5.java
**Intended Behavior**: Store a person's name (`Alice`) and current age (`25`), calculate their age next year (`26`) using integer addition, and print all details including both ages.  
**Issue Type**: Misuse of Data Types.  
**Notes**: `age` is declared as a `String` (`"25"`) instead of an `int`. Adding `yearsToAdd` (`int`) to `age` (`String`) and assigning the result to an `int` triggers a compilation error.