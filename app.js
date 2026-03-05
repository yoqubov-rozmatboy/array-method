// 1. Ichma-ich array yaratamiz
const numbers = [[1, 2], [3, 4], [5, 6]];

// 2. Asl arrayni console ga chiqaramiz
console.log("Original array:", numbers);

// 3. flat() metodini ishlatamiz
const flatNumbers = numbers.flat();

// 4. Natijani chiqaramiz
console.log("Flat array:", flatNumbers);

// 5. Yana chuqurroq nested array yaratamiz
const deepArray = [1, [2, 3], [4, [5, 6]]];

// 6. Asl arrayni chiqaramiz
console.log("Deep array:", deepArray);

// 7. flat() 1 level ochadi
const oneLevel = deepArray.flat();

// 8. Natijani chiqaramiz
console.log("1 level flat:", oneLevel);

// 9. flat(2) ikki daraja ochadi
const twoLevel = deepArray.flat(2);

// 10. Natijani chiqaramiz
console.log("2 level flat:", twoLevel);