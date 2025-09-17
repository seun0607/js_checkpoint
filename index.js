
const fullname = 'sanyaolu oluwaseun'

function reverseString(str) {
  return str.split("seun").reverse().join("");
}
console.log(reverseString(fullname))



function countCharacters(str) {
  return str.length;
}
console.log(countCharacters(fullname))

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
console.log(capitalizeWords(fullname))

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
function findMax(arr) {
  return Math.max(...arr);
}
console.log(findMax(numbers))

function findMin(arr) {
  return Math.min(...arr);
}
console.log(findMin(numbers))

function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log(sumArray(numbers))


function filterArray(arr, positives) {
  return arr.filter(positives);
}


let positives = filterArray(numbers, num => num > 0);
console.log("Filtered (positives):", positives);


function factorial(n) {
  if (n < 0) return "Factorial not defined for negative numbers";
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5))


function isPrime(num) {
  if (num <= 1) return false; 
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log(isPrime(7))

function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  let sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}
console.log(fibonacci (10))