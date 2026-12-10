// // ASSIGNMENT: OBJECTS AS REFERENCE TYPES IN JAVASCRIPT


// // SECTION 1: PRIMITIVE TYPES VS REFERENCE TYPES

// //1]

// var x = 50;
// var y = x;

// y = 100;

// console.log("Q1 x:", x);
// console.log("Q1 y:", y);

// // 50
// // 100

// // Primitive values are copied separately, so changing y1 does not affect x1.


// //2]

// // Primitive values store the actual value.
// // When one primitive variable is assigned to another, a separate copy of the value is created.

// // Objects store reference information.
// // When one object variable is assigned to another, both variables refer to the same object in memory.


// //3]

// var a = "Hello";
// var b = a;

// b = "World";

// console.log("Q3 a:", a);
// console.log("Q3 b:", b);

// // Hello
// // World


// //4]

// var number = 25;
// var number = number;

// number = 50;

// console.log("Q4 Number 1:", number);
// console.log("Q4 Number 2:", number);

// // 25
// // 50

// // Difference:
// // Storing a value creates an independent copy of a primitive value.
// // Storing a reference copies the reference, so both variables can access the same object.


// // SECTION 2: OBJECTS ARE STORED BY REFERENCE

// //1]

// var student1 = {name: "Arvind",age: 18 };
// var student2 = student1;
// student2.name = "Chetan";
// console.log("Q1 Student 1:", student1.name);
// console.log("Q1 Student 2:", student2.name);

// // Chetan
// // Chetan



// //2]

// // When we assign one object variable to another, the reference is copied instead of creating a new object.
// // Both variables point to the same object in memory.


// //3]

// var profile1 = {name: "Vikram", age: 19, course: "CSE" };

// var profile2 = profile1;
// var profile3 = profile1;

// profile3.course = "BCA";

// console.log("Q3:", profile1);

// // { name: "Vikram", age: 19, course: "BCA" }


// //4]

// var person1 = {
//     name: "Rahul",
//     age: 20,
//     city: "Delhi"
// };

// var person2 = person1;
// var person3 = person1;

// person2.name = "Amit";
// person3.city = "Ahmedabad";
// person1.age = 21;

// console.log("Q4 Final Object:", person1);

// // All three variables refer to the same object.


// // SECTION 3: CHANGES AFFECT THE SAME OBJECT

// //1]

// var s1 = { name: "Arvind", marks: 78 };
// var s2 = s1;
// s2.marks = 90;
// s1.name = "Arvind Patel";
// console.log("Q1 s1:", s1);
// console.log("Q1 s2:", s2);

// // Output for both:
// // { name: "Arvind Patel", marks: 90 }

// // Both variables refer to the same object, so changes are visible through both.


// //2]

// // Both references point to one object in memory.
// // Therefore, changing a property through one reference changes the same object accessed through the other reference.
// // Only one object exists in memory.


// //3]

// var student3 = {
//     name: "Chirag",
//     marks: 85
// };

// var display1 = student3;
// var display2 = student3;

// display1.name = "Chirag Patel";
// display2.marks = 95;

// console.log("Q3 Final Object:", student3);

// // Output:
// // { name: "Chirag Patel", marks: 95 }


// //4]

// var person3 = {
//     name: "Rahul",
//     age: 20
// };

// var person4 = person3;

// person4.age = 25;

// console.log("Q4 Before Reassignment:", person3);

// person4 = {
//     name: "Amit",
//     age: 22
// };

// console.log("Q4 Original Object:", person3);
// console.log("Q4 New Object:", person4);

// // Explanation:
// // The age change affected the original object.
// // After reassignment, person4 refers to a new object.
// // The original object remains unchanged by later changes to person4.


// // SECTION 4: ARRAYS WORK THE SAME WAY

// //1]

// var arr1 = [10, 20, 30];
// var arr2 = arr1;
// arr2.push(40);
// arr1[0] = 100;
// console.log("Q1 arr1:", arr1);
// console.log("Q1 arr2:", arr2);

// // Output:
// // [100, 20, 30, 40]
// // [100, 20, 30, 40]


// //2]

// // Arrays are reference types in JavaScript.
// // When we write var b = a, the reference is copied, not a separate array.


//  //3]

// var numbers1 = [5, 10, 15];
// var numbers2 = numbers1;

// numbers2[0] = 100;
// numbers2.push(20);

// console.log("Q3 Original Array:", numbers1);

// // Output:
// // [100, 10, 15, 20]


// //4]

// var array1 = [1, 2, 3];
// var array2 = array1;

// array1[0] = 10;
// array2.push(4);

// console.log("Q4 Final Array:", array1);

// // Output:
// // [10, 2, 3, 4]


// // SECTION 5: HOW TO MAKE AN INDEPENDENT COPY

// //1]

// var s1 = { name: "Harsh", marks: 88 };
// var s2 = {};
// s2.name = s1.name;
// s2.marks = s1.marks;

// s2.marks = 95;

// console.log("Q1 s1 marks:", s1.marks);
// console.log("Q1 s2 marks:", s2.marks);

// // Output:
// // 88
// // 95

// // A new object is created and the primitive property values are copied separately.


// //2]

// // Reference copy:
// // Both variables refer to the same object. Changes through one variable affect the other.

// // Manual independent copy:
// // A new object is created and property values are copied into it.
// // Changes to the new object do not affect the original object
// // when the copied property values are primitives.


// //3]

// var original1 = {
//     name: "Riya",
//     marks: 92
// };

// var referenceCopy = original1;

// referenceCopy.marks = 95;

// console.log("Q3 Original After Reference Copy:", original1);
// console.log("Q3 Reference Copy:", referenceCopy);

// var manualCopy = {};

// manualCopy.name = original1.name;
// manualCopy.marks = original1.marks;

// manualCopy.marks = 100;

// console.log("Q3 Original After Manual Copy:", original1);
// console.log("Q3 Manual Copy:", manualCopy);

// // The manual copy does not affect the original object.


// //4]

// function copyStudent(student) {
//     var newStudent = {};

//     newStudent.name = student.name;
//     newStudent.marks = student.marks;

//     return newStudent;
// }

// var originalStudent = {
//     name: "Mahir",
//     marks: 85
// };

// var copiedStudent = copyStudent(originalStudent);

// copiedStudent.marks = 100;

// console.log("Q4 Original Student:", originalStudent);
// console.log("Q4 Copied Student:", copiedStudent);

// // Output:
// // Original Student: { name: "Mahir", marks: 85 }
// // Copied Student: { name: "Mahir", marks: 100 }


// // SECTION 6: COMMON MISTAKES

// //1]

// var obj1 = {
//     score: 50
// };

// var obj2 = obj1;

// obj2.score = 80;

// console.log("Q1 Actual Output:", obj1.score);

// // Output:
// // 80

// // Common mistake:
// // Thinking that obj2 is a separate object.
// // Actually, obj1 and obj2 refer to the same object.


// //2]

// // Mistake 1:
// // Assumption: Assigning an object to another variable creates a new object.
// // Actual: Both variables refer to the same object.

// // Mistake 2:
// // Assumption: Changing an object through one variable will not affect another.
// // Actual: Both variables show the same changes because they share one object.

// // Mistake 3:
// // Assumption: Assigning an array to another variable creates a separate array.
// // Actual: Both variables refer to the same array.

// // Mistake 4:
// // Assumption: Passing an object to a function creates an independent copy.
// // Actual: The function can modify the original object through its reference.


// //3]

// var list1 = [1, 2, 3];

// // Common mistake: Reference copy
// var list2 = list1;

// list2[0] = 100;

// console.log("Q3 After Reference Copy:");
// console.log("List 1:", list1);
// console.log("List 2:", list2);

// // Both arrays show:
// // [100, 2, 3]


// // Correct independent copy by manually copying elements

// var list3 = [];

// for (var i = 0; i < list1.length; i++) {
//     list3[i] = list1[i];
// }

// list3[0] = 500;

// console.log("Q3 After Independent Copy:");
// console.log("Original List:", list1);
// console.log("Independent List:", list3);

// // Output:
// // Original List: [100, 2, 3]
// // Independent List: [500, 2, 3]


// //4]

// function updateStudent(student) {
//     student.marks = 100;
// }

// var student4 = {
//     name: "Arjun",
//     marks: 75
// };

// updateStudent(student4);

// console.log("Q4 Original Student:", student4);

// // Output:
// // { name: "Arjun", marks: 100 }

// // The function receives a reference to the same object.
// // Therefore, changing its marks inside the function also changes the original object.
// // Returning the object is not necessary for this change.
