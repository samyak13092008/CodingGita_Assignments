// // ASSIGNMENT: ARRAY METHODS IN JAVASCRIPT


// // 1. push()


// //1]
// let colors1 = ["Red", "Blue"];
// colors1.push("Green", "Yellow");
// console.log("1:", colors1);

// //2]
// let numbers1 = [];
// numbers1.push(5, 10, 15);
// console.log("2:", numbers1);

// //3]
// let stationery1 = ["Pen", "Book"];
// stationery1.push("Eraser", "Scale");
// console.log("3:", stationery1);

// //4] 
// //push() adds elements to the end of an array.

// //5] 
// //Yes, push() changes the original array.


// // 2. pop()

// //1]
// let numbers2 = [10, 20, 30, 40, 50];
// let removed1 = numbers2.pop();
// let removed2 = numbers2.pop();
// console.log("Q1 Removed:", removed1, removed2);
// console.log("Q1 Array:", numbers2);

// //2]
// let fruits1 = ["Red", "Blue", "Green"];
// let removedFruit = fruits1.pop();
// console.log("Q2 Removed:", removedFruit);
// console.log("Q2 Array:", fruits1);

// //3]
// let numbers3 = [100, 200, 300, 400];
// let removedNumber = numbers3.pop();
// console.log("Q3 Removed:", removedNumber);

// //4] 
// //pop() on an empty array returns undefined.

// //5] 
// //pop() removes the last element of an array.


// // 3. unshift()

// //1]
// let subjects1 = ["CSS", "JavaScript"];
// subjects1.unshift("HTML");
// console.log("Q1:", subjects1);

// //2]
// let numbers4 = [20, 30];
// numbers4.unshift(5, 10);
// console.log("Q2:", numbers4);

// //3]
// let cities1 = [];
// cities1.unshift("Ahmedabad");
// cities1.unshift("Surat");
// cities1.unshift("Rajkot");
// console.log("Q3:", cities1);

// //4] 
// //unshift() adds elements at the beginning of an array.

// //5] 
// //Yes, unshift() can add multiple elements at once.


// //4. shift()

// //1]
// let cities2 = ["Ahmedabad", "Surat", "Rajkot"];
// let removedCity = cities2.shift();
// console.log("Q1 Removed:", removedCity);
// console.log("Q1 Array:", cities2);

// //2]
// let numbers5 = [10, 20, 30, 40];
// let firstRemoved = numbers5.shift();
// let secondRemoved = numbers5.shift();
// console.log("Q2 Removed:", firstRemoved, secondRemoved);
// console.log("Q2 Array:", numbers5);

// //3]
// let fruits2 = ["Apple", "Banana", "Mango"];
// let firstFruit = fruits2.shift();
// console.log("Q3 Removed:", firstFruit);

// //4] shift() removes the first element, while pop() removes the last element.

// //5] shift() removes an element from the beginning of an array.


// // 5. indexOf()

// //1]
// let fruits3 = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Papaya"];
// console.log("Q1:", fruits3.indexOf("Mango"));

// //2]
// let letters1 = ["A", "B", "C", "B", "D"];
// console.log("Q2:", letters1.indexOf("B"));

// //3]
// let students1 = ["Jenil", "Mahir", "Priyesha", "Yashvi"];
// console.log("Q3:", students1.indexOf("Mahir"));

// //4] indexOf() returns -1 if the element is not found.

// //5]indexOf() returns the first occurrence of an element.

// // 6. lastIndexOf()

// //1]
// let numbers6 = [10, 20, 10, 30, 10];
// console.log("Q1:", numbers6.lastIndexOf(10));

// //2]
// let letters2 = ["X", "Y", "Z", "Y", "X"];
// console.log("Q2 Y:", letters2.lastIndexOf("Y"));
// console.log("Q2 X:", letters2.lastIndexOf("X"));

// //3]
// let numbers7 = [5, 10, 20, 10, 30];
// console.log("Q3:", numbers7.lastIndexOf(10));

// //4] lastIndexOf() returns the last occurrence of an element.

// //5] indexOf() searches from the beginning, while lastIndexOf() searches from the end.

// // 7. includes()

// //1]
// let friends1 = ["Jenil", "Mahir", "Arjun", "Krishna"];
// console.log("Q1:", friends1.includes("Mahir"));

// //2]
// let numbers8 = [11, 22, 33, 44];
// console.log("Q2 33:", numbers8.includes(33));
// console.log("Q2 55:", numbers8.includes(55));

// //3]
// let subjects2 = ["HTML", "CSS", "JavaScript", "Python"];
// console.log("Q3 JavaScript:", subjects2.includes("JavaScript"));
// console.log("Q3 Java:", subjects2.includes("Java"));

// //4] includes() returns true if an element is present, otherwise false.

// //5] includes() checks whether an element exists in an array.


// // 8. reverse()

// //1]
// let numbers9 = [10, 20, 30, 40, 50];
// numbers9.reverse();
// console.log("Q1:", numbers9);

// //2]
// let letters3 = ["A", "B", "C", "D"];
// letters3.reverse();
// console.log("Q2:", letters3);

// //3]
// let cities3 = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];
// cities3.reverse();
// console.log("Q3:", cities3);

// //4] reverse() changes the original array.

// //5] reverse() changes the order of elements in an array.


// // 9. sort()

// //1]
// let students2 = ["Yashvi", "Mahir", "Jenil", "Arjun", "Krishna"];
// students2.sort();
// console.log("Q1:", students2);

// //2]
// let animals1 = ["Dog", "Cat", "Elephant", "Ant"];
// animals1.sort();
// console.log("Q2:", animals1);

// //3]
// let numbers10 = [40, 100, 5, 25];
// numbers10.sort();
// console.log("Q3:", numbers10);

// //4] Default sort() converts elements to strings and sorts them alphabetically.

// //5] Yes, sort() changes the original array.



// // 10. join()


// //1]
// let languages1 = ["JavaScript", "Python", "Java", "C++"];
// console.log("Q1:", languages1.join(" | "));

// //2]
// let subjects3 = ["HTML", "CSS", "JavaScript"];
// console.log("Q2:", subjects3.join(" - "));

// //3]
// let subjects4 = ["Python", "JavaScript", "Mathematics"];
// console.log("Q3:", subjects4.join(" / "));

// //4] The default separator of join() is a comma.

// //5] join() returns a string.

// // 11. concat()

// //1]
// let arr1 = [10, 20, 30];
// let arr2 = [40, 50, 60];
// let result1 = arr1.concat(arr2);
// console.log("Q1:", result1);

// //2]
// let arr3 = [1, 2];
// let arr4 = [3, 4];
// let result2 = arr3.concat(arr4);
// console.log("Q2:", result2);

// //3]
// let arr5 = [1, 2];
// let arr6 = [3, 4];
// let arr7 = [5, 6];
// let result3 = arr5.concat(arr6, arr7);
// console.log("Q3:", result3);

// //4] concat() combines two or more arrays.

// //5] No, concat() does not change the original arrays. It returns a new array.


// // 12. slice()

// //1]
// let numbers11 = [5, 10, 15, 20, 25, 30];
// let result4 = numbers11.slice(2, 5);
// console.log("Q1:", result4);

// //2]
// let numbers12 = [10, 20, 30, 40, 50];
// let result5 = numbers12.slice(1, 4);
// console.log("Q2:", result5);

// //3]
// let numbers13 = [10, 20, 30, 40, 50, 60];
// let result6 = numbers13.slice(0, 3);
// console.log("Q3:", result6);

// //4] slice() does not change the original array.

// //5] The ending index in slice() is not included.



// // 13. splice()


// //1]
// let students3 = ["Jenil", "Mahir", "Arjun"];
// students3.splice(1, 0, "Krishna");
// console.log("Q1:", students3);

// //2]
// let numbers14 = [10, 20, 30, 40, 50];
// numbers14.splice(1, 2, 100);
// console.log("Q2:", numbers14);

// //3]
// let numbers15 = [100, 200, 300];
// numbers15.splice(1, 1, 250);
// console.log("Q3:", numbers15);

// //4] splice() changes the original array.

// //5] splice() can add, remove, and replace elements in an array.


// // 14. toString()


// //1]
// let movies1 = ["Inception", "Avatar", "Interstellar", "Joker"];
// console.log("Q1:", movies1.toString());

// //2]
// let numbers16 = [1, 2, 3, 4];
// console.log("Q2:", numbers16.toString());

// //3]
// let subjects5 = ["HTML", "CSS", "JS"];
// console.log("Q3:", subjects5.toString());

// //4] toString() converts an array into a string.

// //5] toString() separates array elements with commas.


// // 15. fill()

// //1]
// let numbers17 = [1, 2, 3, 4, 5, 6];
// numbers17.fill(10);
// console.log("Q1:", numbers17);

// //2]
// let numbers18 = [1, 2, 3, 4, 5];
// numbers18.fill(0);
// console.log("Q2:", numbers18);

// //3]
// let letters4 = ["A", "B", "C", "D"];
// letters4.fill("Hello");
// console.log("Q3:", letters4);

// //4] fill() changes the original array

// //5] Fill only from index 1 to index 
// let numbers19 = [1, 2, 3, 4, 5];
// numbers19.fill(0, 1, 4);
// console.log("Q5:", numbers19);
