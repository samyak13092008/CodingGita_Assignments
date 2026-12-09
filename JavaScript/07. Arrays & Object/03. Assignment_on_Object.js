// // ASSIGNMENT: OBJECTS IN JAVASCRIPT


// // SECTION 1: WHAT IS AN OBJECT?

// //1]
// let book1 = {
//     title: "The Alchemist",
//     author: "Paulo Coelho",
//     pages: 200
// };
// console.log("Q1:", book1);

// //2]
// let details1 = {
//     name: "Rahul",
//     age: 20,
//     isStudent: true
// };
// console.log("Q2:", details1);

// //3]
// let person1 = {
//     name: "Amit",
//     age: 21,
//     isStudent: true,
//     hobbies: ["Reading", "Playing", "Coding"],
//     address: {
//         city: "Ahmedabad",
//         state: "Gujarat"
//     }
// };
// console.log("Q3:", person1);

// //4]
// let details2 = {
//     name: "Riya",
//     age: 19,
//     isStudent: true,
//     subjects: ["HTML", "CSS", "JavaScript"],
//     address: {
//         city: "Surat"
//     },
//     showMessage: function() {
//         return "Hello!";
//     }
// };
// console.log("Q4:", details2);
// console.log(details2.showMessage());

// //5]
// let student1 = {
//     name: "Mahir",
//     greet: function() {
//         return "Hello, my name is " + this.name;
//     }
// };
// console.log("Q5:", student1.greet());



// // SECTION 2: WHY DO WE NEED OBJECTS?

// //1]
// let studentName1 = "Rahul";
// let studentAge1 = 20;
// let studentCity1 = "Delhi";

// let studentDetails1 = {
//     name: studentName1,
//     age: studentAge1,
//     city: studentCity1
// };
// console.log("Q1:", studentDetails1);

// //2]
// let product1 = {
//     name: "Laptop",
//     price: 50000,
//     available: true
// };
// console.log("Q2:", product1);

// //3] Objects group related data together.They make code more organized and easier to manage.

// //4]
// let student2 = {
//     name: "Arjun",
//     age: 20,
//     course: "BCA"
// };

// let book2 = {
//     title: "JavaScript Basics",
//     author: "John Smith",
//     pages: 150
// };
// console.log("Q4 Student:", student2);
// console.log("Q4 Book:", book2);

// //5]
// let carBrand1 = "Toyota";
// let carModel1 = "Fortuner";
// let carColor1 = "Black";
// let carPrice1 = 3500000;
// let carYear1 = 2025;

// let carDetails1 = {
//     brand: carBrand1,
//     model: carModel1,
//     color: carColor1,
//     price: carPrice1,
//     year: carYear1
// };
// console.log("Q5:", carDetails1);


// // SECTION 3: CREATING OBJECTS

// //1]
// let student3 = {
//     name: "Yashvi",
//     age: 19,
//     marks: 85
// };
// console.log("Q1:", student3);

// //2]
// let employee1 = new Object();

// employee1.name = "Aman";
// employee1.age = 25;
// employee1.salary = 30000;

// console.log("Q2:", employee1);

// //3]
// function Car(brand, model) {
//     this.brand = brand;
//     this.model = model;
// }

// let car1 = new Car("Toyota", "Fortuner");
// let car2 = new Car("Honda", "City");

// console.log("Q3:", car1);
// console.log("Q3:", car2);

// //4]
// let employee2 = {
//     name: "Rohan",
//     age: 28,
//     salary: 40000
// };

// // Same employee data using constructor function
// function Employee(name, age, salary) {
//     this.name = name;
//     this.age = age;
//     this.salary = salary;
// }

// let employee3 = new Employee("Rohan", 28, 40000);

// console.log("Q4 Object Literal:", employee2);
// console.log("Q4 Constructor:", employee3);

// //5]
// function Student(name, marks) {
//     this.name = name;
//     this.marks = marks;
// }

// let student4 = new Student("Rahul", 80);
// let student5 = new Student("Mahir", 90);
// let student6 = new Student("Arjun", 75);

// let studentList1 = [student4, student5, student6];

// console.log("Q5:", studentList1);


// // SECTION 4: ACCESSING OBJECT PROPERTIES

// //1]
// let student7 = {
//     name: "Priya",
//     age: 20
// };

// console.log("Q1 Name:", student7.name);
// console.log("Q1 Age:", student7.age);

// //2]
// let student8 = {
//     "full name": "Rahul Sharma"
// };

// console.log("Q2:", student8["full name"]);

// //3]
// let person2 = {
//     name: "Amit",
//     age: 22
// };

// let propertyName1 = "name";

// console.log("Q3:", person2[propertyName1]);

// //4]
// let person3 = {
//     name: "Riya",
//     age: 20,
//     city: "Ahmedabad",
//     course: "BCA",
//     marks: 85
// };

// // Using dot notation
// console.log("Q4 Dot:", person3.name);
// console.log("Q4 Dot:", person3.age);
// console.log("Q4 Dot:", person3.city);
// console.log("Q4 Dot:", person3.course);
// console.log("Q4 Dot:", person3.marks);

// // Using bracket notation
// console.log("Q4 Bracket:", person3["name"]);
// console.log("Q4 Bracket:", person3["age"]);
// console.log("Q4 Bracket:", person3["city"]);
// console.log("Q4 Bracket:", person3["course"]);
// console.log("Q4 Bracket:", person3["marks"]);

// //5]
// let person4 = {
//     name: "Mahir",
//     age: 20
// };

// let propertyName2 = "name";

// // Correct way
// console.log("Q5 Correct:", person4[propertyName2]);

// // Incorrect way: this looks for a property named propertyName2
// console.log("Q5 Incorrect:", person4.propertyName2);


// // SECTION 5: ADDING NEW PROPERTIES

// //1]
// let book3 = {
//     title: "Python Basics",
//     author: "John"
// };

// book3.pages = 150;
// console.log("Q1:", book3);

// //2]
// let person5 = {
//     name: "Rahul"
// };

// person5["full address"] = "Ahmedabad";
// console.log("Q2:", person5);

// //3]
// let employee4 = {};

// employee4.name = "Aman";
// employee4.age = 25;
// employee4.salary = 35000;
// employee4.city = "Surat";

// console.log("Q3:", employee4);

// //4]
// let student9 = {
//     name: "Priya"
// };

// student9.age = 20;
// student9["home town"] = "Rajkot";

// console.log("Q4:", student9);

// //5]
// let person6 = {};

// person6.name = "Arjun";
// person6.age = 21;
// person6["favorite subject"] = "JavaScript";
// person6["home city"] = "Ahmedabad";

// console.log("Q5:", person6);


// // SECTION 6: UPDATING PROPERTY VALUES

// //1]
// let student10 = {
//     name: "Rahul",
//     age: 18
// };

// student10.age = 20;
// console.log("Q1:", student10);

// //2]
// let person7 = {
//     name: "Amit",
//     city: "Delhi"
// };

// person7.name = "Rohan";
// person7["city"] = "Mumbai";

// console.log("Q2:", person7);

// //3]
// let employee5 = {
//     name: "Karan",
//     salary: 25000,
//     city: "Surat"
// };

// console.log("Q3 Before:", employee5);

// employee5.salary = 40000;
// employee5.city = "Ahmedabad";

// console.log("Q3 After:", employee5);

// //4]
// let details3 = {
//     age: 20
// };

// console.log("Q4 Before:", details3);

// details3.age = "Twenty";

// console.log("Q4 After:", details3);

// //5]

// let student11 = {
//     name: "Rahul",
//     age: 20
// };

// let newName1 = prompt("Enter new student name:");
// let newAge1 = Number(prompt("Enter new age:"));

// student11.name = newName1;
// student11.age = newAge1;

// console.log("Q5 Updated Student:", student11);


// // SECTION 7: DELETING PROPERTIES

// //1]
// let student12 = {
//     name: "Mahir",
//     age: 20,
//     city: "Ahmedabad"
// };

// delete student12.city;
// console.log("Q1:", student12);

// //2]
// let person8 = {
//     name: "Amit",
//     age: 22
// };

// let deleteResult1 = delete person8.salary;

// console.log("Q2 Result:", deleteResult1);
// console.log("Q2 Object:", person8);

// //3]
// let employee6 = {
//     name: "Rohan",
//     age: 25,
//     salary: 30000,
//     city: "Surat"
// };

// delete employee6.age;
// delete employee6.city;

// console.log("Q3:", employee6);

// //4]
// let person9 = {
//     name: "Rahul",
//     age: 21
// };

// if ("age" in person9) {
//     delete person9.age;
// }

// console.log("Q4:", person9);

// //5]
// let student13 = {
//     name: "Priya",
//     age: 19
// };

// delete student13.age;

// console.log("Q5 Deleted Property:", student13.age);

// // Explanation: After deleting a property, accessing it returns undefined.

// // SECTION 8: OBJECTS CAN STORE ANYTHING

// //1]
// let student14 = {
//     name: "Arjun",
//     subjects: ["HTML", "CSS", "JavaScript"]
// };

// console.log("Q1:", student14);

// //2]
// let person10 = {
//     name: "Rahul",
//     address: {
//         city: "Ahmedabad",
//         state: "Gujarat"
//     }
// };

// console.log("Q2:", person10);

// //3]
// let product2 = {
//     name: "Mobile",
//     price: 20000,
//     colors: ["Black", "White", "Blue"],
//     manufacturer: {
//         name: "Samsung",
//         country: "South Korea"
//     }
// };

// console.log("Q3:", product2);

// //4]
// let student15 = {
//     name: "Mahir",
//     marks: 90,

//     getInformation: function() {
//         return this.name + " scored " + this.marks + " marks.";
//     }
// };

// console.log("Q4:", student15.getInformation());

// //5]
// let person11 = {
//     name: "Riya",
//     age: 20,
//     hobbies: ["Reading", "Music"],
//     address: {
//         city: "Surat"
//     },

//     showDetails: function() {
//         return this.name + " is " + this.age + " years old.";
//     }
// };

// console.log("Q5 Name:", person11.name);
// console.log("Q5 Hobby:", person11.hobbies[0]);
// console.log("Q5 City:", person11.address.city);
// console.log("Q5 Method:", person11.showDetails());


// // SECTION 9: METHODS & THE this KEYWORD

// //1]
// let message1 = {
//     showMessage: function() {
//         console.log("Welcome to JavaScript!");
//     }
// };

// message1.showMessage();

// //2]
// let person12 = {
//     name: "Rahul",

//     showName: function() {
//         console.log("My name is " + this.name);
//     }
// };

// person12.showName();

// //3]
// let student16 = {
//     name: "Mahir",
//     marks: 85,

//     getDetails: function() {
//         return "Name: " + this.name + ", Marks: " + this.marks;
//     }
// };

// console.log("Q3:", student16.getDetails());

// //4]
// let student17 = {
//     name: "Arjun",
//     marks: 65,

//     checkResult: function() {
//         if (this.marks >= 40) {
//             return "Passed";
//         } else {
//             return "Failed";
//         }
//     }
// };

// console.log("Q4:", student17.checkResult());

// //5]
// let person13 = {
//     firstName: "Rahul",
//     lastName: "Sharma",
//     age: 20,

//     getFullName: function() {
//         return this.firstName + " " + this.lastName;
//     },

//     checkAdult: function() {
//         if (this.age >= 18) {
//             return "Adult";
//         } else {
//             return "Not Adult";
//         }
//     }
// };

// console.log("Q5 Full Name:", person13.getFullName());
// console.log("Q5 Status:", person13.checkAdult());

// // SECTION 10: LOOPING THROUGH AN OBJECT

// let student18 = {
//     name: "Priya",
//     age: 20,
//     city: "Ahmedabad",
//     marks: 85
// };

// //1]
// console.log("Q1 Keys:");

// for (let key1 in student18) {
//     console.log(key1);
// }

// //2]
// console.log("Q2 Values:");

// for (let key2 in student18) {
//     console.log(student18[key2]);
// }

// //3]
// console.log("Q3 Key and Value:");

// for (let key3 in student18) {
//     console.log(key3 + ": " + student18[key3]);
// }

// //4]
// let count1 = 0;

// for (let key4 in student18) {
//     count1++;
// }

// console.log("Q4 Total Properties:", count1);

// //5]
// console.log("Q5 Number Values:");

// for (let key5 in student18) {
//     if (typeof student18[key5] === "number") {
//         console.log(student18[key5]);
//     }
// }


// // SECTION 11: NESTED OBJECTS

// //1]
// let student19 = {
//     name: "Rahul",
//     address: {
//         city: "Ahmedabad",
//         pincode: 380001
//     }
// };

// console.log("Q1:", student19);

// //2]
// console.log("Q2 City:", student19.address.city);

// //3]
// let company1 = {
//     name: "ABC Company",

//     address: {
//         city: "Surat",
//         state: "Gujarat"
//     },

//     employees: ["Rahul", "Amit", "Priya"]
// };

// console.log("Q3:", company1);

// //4]
// console.log("Q4 Address Properties:");

// for (let key6 in company1.address) {
//     console.log(key6 + ": " + company1.address[key6]);
// }

// //5]
// let school1 = {
//     name: "ABC School",

//     department: {
//         name: "Computer Department",

//         teacher: {
//             name: "Mr. Sharma",
//             subject: "JavaScript"
//         }
//     }
// };

// console.log("Q5 Innermost Value:", school1.department.teacher.subject);

// // SECTION 12: ARRAY OF OBJECTS

// //1]
// let studentsList1 = [
//     { name: "Rahul", marks: 80 },
//     { name: "Mahir", marks: 90 },
//     { name: "Arjun", marks: 75 }
// ];

// console.log("Q1 First Student:", studentsList1[0].name);

// //2]
// console.log("Q2 Student Details:");

// for (let i = 0; i < studentsList1.length; i++) {
//     console.log("Name:", studentsList1[i].name);
//     console.log("Marks:", studentsList1[i].marks);
// }

// //3]
// let products1 = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Tablet", price: 15000 }
// ];

// console.log("Q3 Product Names:");

// for (let i = 0; i < products1.length; i++) {
//     console.log(products1[i].name);
// }

// //4]
// let highestStudent1 = studentsList1[0];

// for (let i = 1; i < studentsList1.length; i++) {
//     if (studentsList1[i].marks > highestStudent1.marks) {
//         highestStudent1 = studentsList1[i];
//     }
// }

// console.log("Q4 Highest Marks Student:", highestStudent1);

// //5]
// let studentsList2 = [
//     { name: "Rahul", marks: 80 },
//     { name: "Mahir", marks: 90 },
//     { name: "Arjun", marks: 75 },
//     { name: "Priya", marks: 85 },
//     { name: "Riya", marks: 70 }
// ];

// let totalMarks1 = 0;

// for (let i = 0; i < studentsList2.length; i++) {
//     totalMarks1 = totalMarks1 + studentsList2[i].marks;
// }

// let averageMarks1 = totalMarks1 / studentsList2.length;

// console.log("Q5 Total Marks:", totalMarks1);
// console.log("Q5 Average Marks:", averageMarks1);


// // SECTION 13: OBJECTS VS ARRAYS

// //1]
// let student20 = {
//     name: "Rahul",
//     age: 20,
//     marks: 85
// };

// console.log("Q1:", student20);

// //2]
// let studentNames1 = ["Rahul", "Mahir", "Arjun"];

// console.log("Q2:", studentNames1);

// //3]
// let book4 = {
//     title: "JavaScript Basics",
//     author: "John"
// };

// let books1 = ["Python", "JavaScript", "HTML"];

// console.log("Q3 Single Book:", book4);
// console.log("Q3 Book Array:", books1);

// //4]
// //An object stores data using named properties.
// // An array stores multiple values using numbered indexes.
// // Example: person.name and fruits[0].

// //5]
// let employee7 = {
//     name: "Amit",
//     age: 25,
//     salary: 30000
// };

// // Use an array for a list of employees.
// let employees1 = [
//     { name: "Amit", age: 25 },
//     { name: "Rahul", age: 28 },
//     { name: "Priya", age: 22 }
// ];

// console.log("Q5 One Employee:", employee7);
// console.log("Q5 Employee List:", employees1);

// // Explanation: An object stores details of one employee,while an array stores a list of multiple employees.


// // SECTION 14: CHECKING PROPERTIES & GETTING KEYS / VALUES

// let person14 = {
//     name: "Rahul",
//     age: 20,
//     city: "Ahmedabad"
// };

// //1]
// console.log("Q1:", "age" in person14);

// //2]
// console.log("Q2:", Object.keys(person14));

// //3]
// console.log("Q3 Values:", Object.values(person14));
// console.log("Q3 Entries:", Object.entries(person14));

// //4]
// if ("age" in person14) {
//     console.log("Q4 Age:", person14.age);
// } else {
//     console.log("Q4 Not found");
// }

// //5]
// let keys1 = Object.keys(person14);

// console.log("Q5 Number of Properties:", keys1.length);



// // SECTION 15: COMPLETE EXAMPLE

// //1]
// let student21 = {
//     name: "Mahir",
//     scores: [80, 90, 70],

//     getTotal: function() {
//         let total = 0;

//         for (let i = 0; i < this.scores.length; i++) {
//             total = total + this.scores[i];
//         }

//         return total;
//     }
// };

// console.log("Q1 Total:", student21.getTotal());

// //2]
// student21.getAverage = function() {
//     let total = this.getTotal();
//     return total / this.scores.length;
// };

// console.log("Q2 Average:", student21.getAverage());

// //3]
// student21.getResult = function() {
//     return {
//         total: this.getTotal(),
//         average: this.getAverage()
//     };
// };

// console.log("Q3 Result:", student21.getResult());

// //4]
// student21.getHighest = function() {
//     let highest = this.scores[0];

//     for (let i = 1; i < this.scores.length; i++) {
//         if (this.scores[i] > highest) {
//             highest = this.scores[i];
//         }
//     }

//     return highest;
// };

// console.log("Q4 Highest Score:", student21.getHighest());

// //5]
// let student22 = {
//     name: "Rahul",
//     scores: [85, 90, 80],

//     getAverage: function() {
//         let total = 0;

//         for (let i = 0; i < this.scores.length; i++) {
//             total = total + this.scores[i];
//         }

//         return total / this.scores.length;
//     },

//     getGrade: function() {
//         let average = this.getAverage();

//         if (average >= 80) {
//             return "A";
//         } else if (average >= 60) {
//             return "B";
//         } else {
//             return "C";
//         }
//     }
// };

// console.log("Q5 Average:", student22.getAverage());
// console.log("Q5 Grade:", student22.getGrade());


// // SECTION 16: COMMON MISTAKES

// //1]
// let person15 = {
//     name: "Rahul",
//     age: 20
// };

// let propertyName3 = "name";

// // Wrong way
// console.log("Q1 Wrong:", person15.propertyName3);

// // Correct way
// console.log("Q1 Correct:", person15[propertyName3]);

// //2]
// let student23 = {
//     "full name": "Mahir Jain"
// };

// // Correct way to access property with a space
// console.log("Q2:", student23["full name"]);

// //3]
// //We should not depend on the order of object properties.We should access properties using their keys.

// let person16 = {
//     name: "Amit",
//     age: 21,
//     city: "Surat"
// };

// console.log("Q3 Name:", person16.name);
// console.log("Q3 Age:", person16.age);

// //4]

// let student24 = {
//     name: "Priya",

//     // Incorrect: name is not a variable in this function's scope.
//     wrongMethod: function() {
//         return name;
//     },

//     // Correct: this.name accesses the object's name property.
//     correctMethod: function() {
//         return this.name;
//     }
// };


// console.log("Q4 Correct:", student24.correctMethod());

// //5]

// // Mistake 1: Using dot notation for a key stored in a variable
// let person17 = {
//     name: "Rahul"
// };

// let key1 = "name";

// // Wrong
// console.log("Q5 Mistake 1:", person17.key1);

// // Correct
// console.log("Q5 Correct 1:", person17[key1]);

// // Mistake 2: Using dot notation for a key containing a space
// let person18 = {
//     "full name": "Riya Sharma"
// };

// // Wrong
// // console.log(person18.full name);

// // Correct
// console.log("Q5 Correct 2:", person18["full name"]);

// // Mistake 3: Forgetting this when accessing an object's property
// let student25 = {
//     name: "Arjun",

//     // Wrong: name is not defined here.
//     wrongName: function() {
//         return name;
//     },

//     // Correct
//     correctName: function() {
//         return this.name;
//     }
// };

// // The incorrect method is not called because it can cause an error.
// console.log("Q5 Correct 3:", student25.correctName());


