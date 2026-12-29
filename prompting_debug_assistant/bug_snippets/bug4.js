function printNumbers(numbers) {
    console.log("Printing numbers:");

    for (let i = 0; i <= numbers.length; i++) {
        console.log(numbers[i]);
    }
}

function main() {
    const numbers = [10, 20, 30, 40, 50];

    printNumbers(numbers);
}

main();
