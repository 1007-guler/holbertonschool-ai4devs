def calculate_average(numbers):
    total = 0
    for number in numbers:
        total += number
    average = total / len(numbers)
    return average


def main():
    scores = [85, 90, 78, 92, 88]
    result = calculate_average(scores)
    print("The average score is:", result


main()