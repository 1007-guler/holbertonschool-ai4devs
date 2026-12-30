## Bug Report – bug1.py
- **Summary**: Syntax error in the `print()` statement.  
- **Root Cause**: Missing closing parenthesis `)` at the end of `print("The average score is:", result`.  
- **Resolution**: AI suggested closing the parenthesis. Updated the line to `print("The average score is:", result)`.  
- **Lesson Learned**: Always check matching parentheses and run a quick syntax check before finalizing code.

## Bug Report – bug2.py
- **Summary**: Logical error in discount calculation.  
- **Root Cause**: Added `discount_amount` to `price` (`price + discount_amount`) instead of subtracting it, inflating the final price to `120.0`.  
- **Resolution**: AI suggested changing `+` to `-`. Updated the formula to `final_price = price - discount_amount` to correctly return `80.0`.  
- **Lesson Learned**: Always verify mathematical formulas with known test values, because logical errors do not trigger crashes.

## Bug Report – bug3.js
- **Summary**: Runtime `TypeError` when accessing a property on `null`.  
- **Root Cause**: Calling `displayUser(user2)` passed `null` into `getUserName()`, where `user.name` crashed at runtime.  
- **Resolution**: AI suggested adding a null check before accessing `user.name`. Added `if (!user || !user.name) { return "GUEST"; }` in `getUserName()`.  
- **Lesson Learned**: Always validate object inputs against `null` or missing properties before accessing nested fields.

## Bug Report – bug4.js
- **Summary**: Off-by-one error in the `for` loop condition.  
- **Root Cause**: Using `i <= numbers.length` instead of `i < numbers.length` caused one extra iteration at index `5`, printing `undefined` and reporting `Total printed: 6`.  
- **Resolution**: AI suggested changing `<=` to `<`. Updated the loop to `for (let i = 0; i < numbers.length; i++)`.  
- **Lesson Learned**: For zero-indexed arrays, always verify loop boundaries so the last index is `length - 1`.

## Bug Report – bug5.java
- **Summary**: Compilation error due to data type mismatch.  
- **Root Cause**: `age` was declared as a `String` (`"25"`) instead of an `int`, so `age + yearsToAdd` could not be assigned to `int nextYearAge`.  
- **Resolution**: AI suggested using an integer type for numeric age calculations. Changed `String age = "25";` to `int age = 25;` (and manually matched the class name to `bug5_fixed` in the fixed file).  
- **Lesson Learned**: Always declare numeric values with proper numeric data types (`int`, `double`) when performing arithmetic operations.
