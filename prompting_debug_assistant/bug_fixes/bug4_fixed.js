function printNumbers(numbers) {
  console.log("Printing numbers:");
  let count = 0;
  for (let i = 0; i < numbers.length; i++) {
    console.log("Index " + i + ": " + numbers[i]);
    count++;
  }
  console.log("Total printed:", count);
}

function main() {
  const numbers = [10, 20, 30, 40, 50];
  printNumbers(numbers);
}

main();
