// // 1. What Is an Array?

// //1]
// //An array is a special variable in JavaScript that is used to store multiple values in a single variable.

// //2]
// //The position of a value inside an array is called an index.

// //3]
// //The index of an array always starts from 0.

// //4]
// //The value stored at index 2 is 30.

// //5]
// //The index of 40 is 3.

// // 2. Creating Arrays

// //1]
// //1. Using array literal ([]).
// //2. Using the Array constructor (new Array()).

// //2]
// //The array literal method ([]) is recommended.

// //3]
// //let students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];

// //4]
// //let marks = new Array(85, 90, 78);

// //5]
// //The new keyword is used when creating an array using the Array constructor.


// // 3. Accessing Values in an Array

// //1]
// //We use the index number inside square brackets [] to access a specific value in an array.

// //2]
// //Jenil

// //3]
// //Priyesha

// //4
// //JavaScript returns undefined when we try to access an index that does not exist in an array.

// //5]
// //console.log(colors[0]);

// // 4. Updating Values

// //1]
// //We can update a specific value by using its index number and assigning a new value to it.

// //2]
// marks[1] = 95;

// //3
// //[80, 95, 90]

// //4
// //False

// //5
// //Yes, we can assign a value at an index outside the current bounds of an array. JavaScript increases the array's length and creates empty slots between the existing elements and the new index. This creates a sparse array.

// // 5. Array length

// //1]
// //The built-in property is called length.

// //2]
// //4

// //3]
// //The length of an empty array is 0.

// //4]
// //The length property is useful because it tells us the total number of elements in an array.

// //5]
// //length is a property, not a function. Therefore, we use arr.length without parentheses.

// // 6. Looping Through Arrays

// //1]
// //1. for loop.
// //2. while loop.

// //2]
// //We use the condition i < array.length to ensure that the loop stops before going outside the array.

// //3]
// //The increment step (i++) is placed after the array access and printing statement inside the while loop.

// //4]
// let students = ["Jenil", "Mahir", "Priyesha"];

// for (let i = 0; i < students.length; i++{
//     console.log(students[i]);
// }

// //5]
// //The loop runs one extra time and tries to access an index that does not exist. It returns undefined for that extra access.

// //6]
// let subject = ["HTML", "CSS", "JavaScript"];

// for (let sub of subject){
//     console.log(sub);
// }

// //7]
// //The main advantage of a for...of loop is that it directly gives us the values of an array. We do not need to manage index numbers or write an extra condition.

// //8]
// const colors = ["Red", "Blue", "Green"];

// for (const color of colors) {
//     console.log(color, colors.indexOf(color));
// }

// // 7. ADDING ELEMENTS TO ARRAYS

// //1]
// //push() adds at the end.

// //2]
// //unshift() adds at the beginning.

// //3] 
// //Output: [1, 2, 3, 4]

// //4]
// //Final output: [0, 1, 2, 3, 4]

// //5] 
// //True

// let nums = [1, 2, 3];
// nums.push(4);
// console.log(nums);
// nums.unshift(0);
// console.log(nums);


// // 8. REMOVING ELEMENTS

// //1] 
// //pop() removes last element.

// //2] 
// //shift() removes first element.

// //3] 
// //pop() removes 500.

// //4] 
// //shift() removes 100.

// //5] 
// //Both return the removed element.

// let removeNums = [100, 200, 300, 400, 500];
// let removedLast = removeNums.pop();
// console.log(removedLast);
// console.log(removeNums);
// let removedFirst = removeNums.shift();
// console.log(removedFirst);
// console.log(removeNums);

// // 9. SEARCHING IN ARRAYS

// //1] 
// //indexOf() returns index if found.

// //2] 
// //Returns -1 if not found.

// //3] 
// //Output: 1

// //4] 
// //Output: -1

// //5] 
// //Use students.indexOf("Priyesha").

// const names = ["Jenil", "Mahir", "Arjun"];
// console.log(names.indexOf("Mahir"));
// console.log(names.indexOf("Krishna"));
// console.log(studentNames.indexOf("Priyesha"));


// // 10. ARRAY WITH DIFFERENT DATA TYPES

// //1] 
// //Yes, arrays can store different data types.

// //2]
// //Example array below.

// //3]
// //Use typeof operator.

// //4]
// //Output: number

// //5] 
// //Output: boolean

// const data = [100, "Hello", true, null];

// console.log(typeof data[0]);
// console.log(typeof data[1]);
// console.log(typeof data[2]);
// console.log(typeof data[3]);

// // 11. ARRAY OF ARRAYS (2D ARRAYS)

// //1]

// const matrix1 = [
//     [10, 20],
//     [30, 40],
//     [50, 60],
//     [70, 80]
// ];

// for (let i = 0; i < matrix1.length; i++){
//     console.log(matrix1[i][1]);
// }


// //2]

// const marksMatrix = [
//     [85, 90, 78],
//     [70, 75, 80],
//     [88, 82, 95],
//     [60, 65, 70]
// ];

// console.log(marksMatrix[2]);


// //3]

// const matrix2 = [
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12]
// ];

// let totalElements = 0;

// for (let i = 0; i < matrix2.length; i++){
//     totalElements = totalElements + matrix2[i].length;
// }

// console.log("Total elements:", totalElements);


// //4]

// const matrix3 = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// matrix3[1][1] = 0;

// console.log(matrix3);


// //5]

// const matrix4 = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// console.log(matrix4[0][2]);


// // 12. REAL-WORLD EXAMPLE

// const realMarks = [
//     [85, 90, 92],
//     [70, 75, 80],
//     [88, 82, 89]
// ];

// //1] marks[i] represents one student's marks.
// //2] marks.length automatically counts students.
// //3] If one mark is missing, average can become NaN.

// for (let i = 0; i < realMarks.length; i++){
//     const studentMarks = realMarks[i];
//     const total = studentMarks[0] + studentMarks[1] + studentMarks[2];
//     const avg = total / 3;
//     console.log("Student " + (i + 1) + " average: " + avg);
// }

// // 13. COMMON MISTAKES

// //1]

// const arrr = [10, 20, 30];

// console.log(arr[3]);


// //2] 
// //arr[arr.length] = 10 is valid.It adds 10 at the end of an array.push() is generally easier to understand.

// //3]

// let correctArr = [10, 20, 30];
// correctArr.push(40);
// console.log(correctArr);


// //4]
// // Empty slots are created at indexes 3 and 4.

// let sparseArr = [10, 20, 30];
// sparseArr[5] = 60;
// console.log(sparseArr);


// //5] false
// //6] 
// //Array uses numbered indexes.
// // Object uses key-value pairs.


// // 14. PRACTICE EXERCISES

// //1]

// const numbers = [12, 7, 18, 25, 4, 9, 30];

// for (let i = 0; i < numbers.length; i++){
//     if (numbers[i] % 2 == 0) {
//         console.log(numbers[i]);
//     }
// }


// //2]

// const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];

// for (let i = cities.length - 1; i >= 0; i--){
//     console.log(cities[i]);
// }


// //3]

// const scores = [12, 45, 7, 89, 23];

// let largest = scores[0];
// let secondLargest = scores[0];

// for (let i = 0; i < scores.length; i++){

//     if (scores[i] > largest) {
//         secondLargest = largest;
//         largest = scores[i];
//     }
//     else if (scores[i] > secondLargest && scores[i] < largest){
//         secondLargest = scores[i];
//     }
// }

// console.log("Second largest:", secondLargest);


// //4]

// const color = ["Red", "Blue", "Green", "Yellow"];

// color.push("Purple");
// color.unshift("Black");

// console.log(color);


// //5]

// const Matrix = [
//     [10, 20, 30],
//     [40, 50, 60]
// ];

// let sum = 0;

// for (let i = 0; i < Matrix.length; i++) {

//     for (let j = 0; j < Matrix[i].length; j++) {
//         sum = sum + Matrix[i][j];
//     }
// }

// console.log("Sum:", sum);


// //6]

// const Marks = [45, 67, 89, 32, 76, 91, 54];

// let count = 0;

// for (let i = 0; i < Marks.length; i++){

//     if (Marks[i] > 50) {
//         count++;
//     }
// }

// console.log("Count:", count);


// //7]

// const Matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// for (let i = 0; i < Matrix.length; i++){
//     console.log(Matrix[i][i]);
// }

// // 15. MULTIPLE CHOICE QUESTIONS

// //1] Answer: d) 20

// const arr = [5, 10, 15, 20];

// console.log(arr[arr.length - 1]);


// //2] Answer: c) unshift(5)

// const arr2 = [10, 20, 30];
// arr2.unshift(5);
// console.log(arr2);


// //3] Answer: c) -1

// const fruits = ["Apple", "Banana", "Mango"];

// console.log(fruits.indexOf("Orange"));


// //4] Answer: c) Arrays can store mixed data types.


// //5] Answer: b) [1, 2, 4]

// let Nums = [1, 2, 3];

// Nums.pop();
// Nums.push(4);

// console.log(Nums);


// //6] Answer: d) 60

// const Matrix = [
//     [10, 20],
//     [30, 40],
//     [50, 60]
// ];

// console.log(Matrix[2][1]);


// //7] Answer: b) string

// const Data = [10, "Hello", false];

// console.log(typeof Data[1]);


// // 16-A. SHOPPING CART CALCULATOR

// const cart = [
//     ["Laptop", 45000, 1],
//     ["Mouse", 800, 2],
//     ["Keyboard", 1500, 1],
//     ["Headphones", 2500, 1]
// ];

// let grandTotal = 0;

// for (let i = 0; i < cart.length; i++){

//     let name = cart[i][0];
//     let price = cart[i][1];
//     let quantity = cart[i][2];

//     let itemTotal = price * quantity;

//     console.log("Product:", name);
//     console.log("Price:", price);
//     console.log("Quantity:", quantity);
//     console.log("Item Total:", itemTotal);

//     grandTotal = grandTotal + itemTotal;
// }

// console.log("Grand Total:", grandTotal);

// if (grandTotal > 50000) {

//     let discount = grandTotal * 10 / 100;

//     let finalAmount = grandTotal - discount;

//     console.log("Discount:", discount);
//     console.log("Final Payable Amount:", finalAmount);
// }
// else {
//     console.log("Final Payable Amount:", grandTotal);
// }


// // 16-B. CLASSROOM ATTENDANCE TRACKER

// const attendance = [
//     ["Jenil", ["P", "P", "A", "P", "P"]],
//     ["Mahir", ["P", "A", "P", "P", "A"]],
//     ["Yashvi", ["P", "P", "P", "P", "P"]],
//     ["Arjun", ["A", "A", "P", "P", "A"]]
// ];

// let highestAttendance = 0;
// let highestStudent = "";

// for (let i = 0; i < attendance.length; i++) {

//     let name = attendance[i][0];
//     let records = attendance[i][1];

//     let present = 0;
//     let absent = 0;

//     for (let j = 0; j < records.length; j++) {

//         if (records[j] == "P") {
//             present++;
//         }
//         else {
//             absent++;
//         }
//     }

//     let percentage = (present / records.length) * 100;

//     let status;

//     if (percentage >= 75) {
//         status = "Good";
//     }
//     else {
//         status = "Low Attendance";
//     }

//     console.log("Name:", name);
//     console.log("Present:", present);
//     console.log("Absent:", absent);
//     console.log("Attendance:", percentage + "%");
//     console.log("Status:", status);

//     if (percentage > highestAttendance) {
//         highestAttendance = percentage;
//         highestStudent = name;
//     }
// }

// console.log("Highest Attendance:", highestStudent);
// console.log("Percentage:", highestAttendance + "%");


// // 16-C. MOVIE RATING ANALYZER

// const movies = [
//     ["Inception", [9, 8, 9, 10, 8]],
//     ["Avatar", [7, 8, 7, 6, 8]],
//     ["Interstellar", [10, 9, 9, 10, 9]],
//     ["Joker", [8, 7, 8, 9, 8]]
// ];

// let highestAverage = 0;
// let highestMovie = "";

// for (let i = 0; i < movies.length; i++) {

//     let name = movies[i][0];
//     let ratings = movies[i][1];

//     let total = 0;

//     for (let j = 0; j < ratings.length; j++) {
//         total = total + ratings[j];
//     }

//     let average = total / ratings.length;

//     let verdict;

//     if (average >= 9) {
//         verdict = "Excellent";
//     }
//     else if (average >= 7) {
//         verdict = "Good";
//     }
//     else {
//         verdict = "Average";
//     }

//     console.log("Movie:", name);
//     console.log("Ratings:", ratings.join(" "));
//     console.log("Average Rating:", average);
//     console.log("Verdict:", verdict);

//     if (average > highestAverage) {
//         highestAverage = average;
//         highestMovie = name;
//     }
// }

// console.log("Highest Rated Movie:", highestMovie);
// console.log("Highest Average:", highestAverage);


// // 16-D. TEMPERATURE OF THE WEEK

// const temperatures = [
//     ["Monday", 32],
//     ["Tuesday", 35],
//     ["Wednesday", 30],
//     ["Thursday", 28],
//     ["Friday", 33],
//     ["Saturday", 36],
//     ["Sunday", 31]
// ];

// let highest = temperatures[0][1];
// let lowest = temperatures[0][1];

// let highestDay = temperatures[0][0];
// let lowestDay = temperatures[0][0];

// let temperatureTotal = 0;

// for (let i = 0; i < temperatures.length; i++) {

//     let day = temperatures[i][0];
//     let temp = temperatures[i][1];

//     console.log(day + ":", temp);

//     temperatureTotal = temperatureTotal + temp;

//     if (temp > highest) {
//         highest = temp;
//         highestDay = day;
//     }

//     if (temp < lowest) {
//         lowest = temp;
//         lowestDay = day;
//     }

//     if (temp >= 35) {
//         console.log("Heat Alert on " + day);
//     }
// }

// let averageTemperature = temperatureTotal / temperatures.length;

// console.log("Highest Temperature:", highest);
// console.log("Highest Temperature Day:", highestDay);

// console.log("Lowest Temperature:", lowest);
// console.log("Lowest Temperature Day:", lowestDay);

// console.log("Average Temperature:", averageTemperature);


