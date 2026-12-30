def calculate_average(numbers):
    total = 0
    count = len(numbers)
    for number in numbers:
        total += number
    if count == 0:
        return 0
    average = total / count
    return average

def main():
    scores = [85, 90, 78, 92, 88]
    result = calculate_average(scores)
    print("The average score is:", result)

main()
