// // ASSIGNMENT: OBJECTS, REFERENCES & DATA HANDLING IN JAVASCRIPT


// // SECTION 1: REFERENCE DATATYPE & VALUE DATATYPE

// //1]

// var score = 85;
// var newScore = score;

// newScore = 95;

// console.log("Q1 Score:", score);
// console.log("Q1 New Score:", newScore);


// //2]

// var student= {
//     name: "Chetan",
//     age: 21
// };

// var temp = student;

// temp.name = "Rahul";

// console.log("Q2 Student:", student);
// console.log("Q2 Temp:", temp);


// //3]

// var marks = [70, 80, 90];
// var copyMarks = marks;

// copyMarks.push(95);

// console.log("Q3 Marks:", marks);
// console.log("Q3 Copy Marks:", copyMarks);


// //4]

// var city = "Pune";
// var newCity = city;

// newCity = "Mumbai";

// console.log("Q4 City:", city);
// console.log("Q4 New City:", newCity);


// //5]

// var a = 40;
// var b = a;
// b = 60;
// console.log("Q5 a:", a);
// console.log("Q5 b:", b);

// // A primitive value is copied independently.


// //6]

// var obj1 = { name: "Priya" };
// var obj2 = obj1;
// obj2.name = "Sneha";
// console.log("Q6:", obj1.name);

// // Sneha


// //7]

// // Value Datatype stores primitive values such as numbers, strings and booleans. When assigned to another variable, a separate copy of the value is created.

// // Reference Datatype includes objects and arrays.
// // When assigned to another variable, the reference is copied, so both variables can access the same object.


// // SECTION 2: CALL BY VALUE & CALL BY REFERENCE (CALL BY SHARING)


// //1]

// function updateNumber(number) {
//     number = 100;
// }

// var number = 50;

// updateNumber(number);

// console.log("Q1 Number:", number);

// // 50


// //2]

// function updateStudent(student) {
//     student.marks = 95;
// }

// var student2 = {
//     name: "Amit",
//     marks: 80
// };

// updateStudent(student2);

// console.log("Q2 Student:", student2);

// // { name: "Amit", marks: 95 }


// //3]

// function addSubject1(subjects) {
//     subjects.push("JavaScript");
// }

// var subjects1 = ["HTML", "CSS"];

// addSubject1(subjects1);

// console.log("Q3 Subjects:", subjects1);

// // ["HTML", "CSS", "JavaScript"]


// //4]

// function changeObject1(person) {
//     person = {
//         name: "Rahul",
//         city: "Mumbai"
//     };
// }

// var person1 = {
//     name: "Amit",
//     city: "Delhi"
// };

// changeObject1(person1);

// console.log("Q4 Person:", person1);

// // { name: "Amit", city: "Delhi" }


// //5]

// function change(x) {
//     x = 200;
// }

// var num = 50;
// change(num);
// console.log("Q5:", num);

// // 50


// //6]

// function update(obj) {
//     obj.city = "Delhi";
// }

// var person = { city: "Jaipur" };
// update(person);
// console.log("Q6:", person.city);

// // Delhi


// //7]

// // JavaScript uses Call by Value.
// // When an object is passed to a function, the value of its reference is copied into the parameter.

// // Call by Sharing means both the original variable and the function parameter can access the same object.
// // Therefore, changing an object's property inside a function also changes the original object.
// // Reassigning the parameter does not change the original variable.


// // SECTION 3: IMMUTABILITY & MUTABILITY

// //1]

// var user = {
//     name: "Meera"
// };

// user.name = "Ananya";

// console.log("Q1 User:", user);

// // { name: "Ananya" }


// //2]

// var colors = ["Red", "Blue"];

// colors.push("Green");

// console.log("Q2 Colors:", colors);

// // ["Red", "Blue", "Green"]


// //3]

// var student = {
//     name: "Rahul",
//     marks: 80
// };

// Object.freeze(student);

// student.marks = 95;
// student.city = "Ahmedabad";

// console.log("Q3 Student:", student);

// // { name: "Rahul", marks: 80 }


// //4]

// var numbers = [10, 20, 30];

// Object.freeze(numbers);

// try {
//     numbers.push(40);
// } catch (error) {
//     console.log("Q4 Push Error:", error.message);
// }

// numbers[0] = 100;

// console.log("Q4 Numbers:", numbers);

// // [10, 20, 30]


// //5]

// var str = "Hello";
// str[0] = "h";
// console.log("Q5:", str);

// // Hello


// //6]

// var book = { title: "JS" };
// Object.freeze(book);
// book.title = "JavaScript";
// book.pages = 300;
// console.log("Q6:", book);

// // { title: "JS" }


// //7]

// // Mutable data can be changed after it is created.
// // Example: Objects and arrays.

// // Immutable data cannot be changed after it is created.
// // Example: Strings and numbers.

// // We can use Object.freeze() to prevent changes to an object's own properties.


// // SECTION 4: USEFUL OBJECT BUILT-IN METHODS

// //1]

// var student = {
//     name: "Mahir",
//     age: 20,
//     marks: 90
// };

// console.log("Q1 Keys:", Object.keys(student));

// // ["name", "age", "marks"]


// //2]

// var person = {
//     name: "Rahul",
//     age: 21,
//     city: "Ahmedabad"
// };

// console.log("Q2 Values:", Object.values(person));

// // ["Rahul", 21, "Ahmedabad"]


// //3]

// var employee = {
//     name: "Amit",
//     age: 25,
//     salary: 30000
// };

// var entries = Object.entries(employee);

// console.log("Q3 Entries:");

// for (var i = 0; i < entries.length; i++) {
//     console.log(entries[i][0] + ": " + entries[i][1]);
// }


// //4]

// var details = {
//     name: "Riya"
// };

// var details = {
//     age: 20
// };

// var combined = Object.assign({}, details, details);

// console.log("Q4 Combined:", combined);

// // { name: "Riya", age: 20 }


// //5]

// var car = {
//     brand: "Tata",
//     model: "Nexon",
//     info: function() {
//         console.log(this.brand + " " + this.model);
//     }
// };

// car.info();

// // Tata Nexon


// //6]

// var user = { name: "Rohan", age: 22 };

// console.log("Q6:", "name" in user);
// console.log("Q6:", "city" in user);

// // true
// // false


// //7]

// // The this keyword refers to the object that calls the method.
// // It is used to access the object's properties and methods.

// var person = {
//     name: "Rahul",

//     greet: function() {
//         console.log("Hello " + this.name);
//     }
// };

// person.greet();

// // Hello Rahul


// // SECTION 5: COPYING OBJECTS & ARRAYS

// //1]

// var s1 = {
//     name: "Mahir",
//     marks: 85
// };

// var s2 = Object.assign({}, s1);

// s2.marks = 95;

// console.log("Q1 Original:", s1);
// console.log("Q1 Copy:", s2);

// // Original marks: 85
// // Copy marks: 95


// //2]

// var person = {
//     name: "Rahul",
//     age: 20
// };

// var person = { ...person };

// person.name = "Amit";

// console.log("Q2 Original:", person);
// console.log("Q2 Copy:", person);


// //3]

// var arr1 = [10, 20, 30];

// var arr2 = arr1.slice();

// arr2.push(40);

// console.log("Q3 Original:", arr1);
// console.log("Q3 Copy:", arr2);

// // Original: [10, 20, 30]
// // Copy: [10, 20, 30, 40]


// //4]

// var arr = [10, 20, 30];

// var arr = [...arr];

// arr[0] = 100;

// console.log("Q4 Original:", arr);
// console.log("Q4 Copy:", arr);


// 5]

// var obj1 = { x: 10 };
// var obj2 = Object.assign({}, obj1);
// obj2.x = 20;
// console.log("Q5 Original:", obj1.x);
// console.log("Q5 Copy:", obj2.x);

// // 10
// // 20


// //6]

// var a = [1, 2, 3];
// var b = [...a];
// b.push(4);
// console.log("Q6 a:", a);
// console.log("Q6 b:", b);

// // [1, 2, 3]
// // [1, 2, 3, 4]


// //7]

// // Assignment (=) copies the reference of an object.
// // Both variables point to the same object.

// // Object.assign() and the spread operator create a new
// // object with copied top-level properties.
// // These methods make shallow copies.


// // SECTION 6: JSON

// //1]

// var student = {
//     name: "Rahul",
//     age: 20,
//     city: "Ahmedabad"
// };

// var jsonString = JSON.stringify(student);

// console.log("Q1 JSON:", jsonString);


// //2]

// var convertedStudent = JSON.parse(jsonString);

// console.log("Q2 Name:", convertedStudent.name);

// // Rahul


// //3]

// var person = {
//     name: "Riya",
//     age: 21
// };

// var jsonString = JSON.stringify(person);

// var parsedPerson = JSON.parse(jsonString);

// parsedPerson.age = 22;

// console.log("Q3 Original:", person);
// console.log("Q3 Parsed:", parsedPerson);


// //4]

// var jsonString = '{"name":"Mahir","marks":90}';

// var student = JSON.parse(jsonString);

// console.log("Q4 Marks:", student.marks);

// // 90


// //5]

// var student = { name: "Sneha", marks: 91 };
// var str = JSON.stringify(student);
// console.log("Q5:", str);

// // {"name":"Sneha","marks":91}


// //6]

// var jsonStr = '{"name":"Ravi","age":23}';
// var obj = JSON.parse(jsonStr);
// console.log("Q6:", obj.name);

// // Ravi


// //7]

// // A JavaScript object is a data structure used in JavaScript.
// // JSON is a text format used to store and exchange data.

// // JSON supports strings, numbers, booleans, null,
// // arrays and objects, but it does not support functions.
// // Functions cannot be stored as JSON data.


// // SECTION 7: SHALLOW COPY VS DEEP COPY

// //1]

// var original = {
//     name: "Rahul",
//     address: {
//         city: "Surat"
//     }
// };

// var shallow = Object.assign({}, original);

// shallow.address.city = "Ahmedabad";

// console.log("Q1 Original:", original);


// //2]

// var original = {
//     name: "Priya",
//     address: {
//         city: "Surat"
//     }
// };

// var deep = JSON.parse(JSON.stringify(original));

// deep.address.city = "Rajkot";

// console.log("Q2 Original:", original);
// console.log("Q2 Deep Copy:", deep);


// //3]

// var original = {
//     name: "Mahir",
//     subjects: ["HTML", "CSS"]
// };

// var shallow = Object.assign({}, original);

// shallow.subjects.push("JavaScript");

// console.log("Q3 Original:", original);


// //4]

// var original = {
//     name: "Riya",
//     address: {
//         city: "Delhi"
//     }
// };

// var shallow = Object.assign({}, original);

// var deep = JSON.parse(JSON.stringify(original));

// shallow.address.city = "Mumbai";

// deep.address.city = "Surat";

// console.log("Q4 Original:", original);
// console.log("Q4 Shallow:", shallow);
// console.log("Q4 Deep:", deep);


// //5]

// var original = { name: "Priya", address: { city: "Surat" } };

// var shallow = Object.assign({}, original);

// shallow.address.city = "Ahmedabad";

// console.log("Q5:", original.address.city);

// // Ahmedabad


// //6]

// var original = { name: "Priya", address: { city: "Surat" } };

// var deep = JSON.parse(JSON.stringify(original));

// deep.address.city = "Rajkot";

// console.log("Q6:", original.address.city);

// // Surat


// //7]

// // Shallow Copy creates a new outer object, but nested objects and arrays are still shared.

// // Deep Copy creates a separate copy of the outer object and its nested objects and arrays.

// // We prefer deep copy when we need to change nested data without affecting the original object.


// // SECTION 8: NESTED OBJECTS, ARRAYS OF OBJECTS & COMPLEX STRUCTURES


// //1]

// var student = {
//     name: "Rahul",
//     address: {
//         city: "Ahmedabad",
//         pincode: 380001
//     }
// };

// console.log("Q1 City:", student.address.city);


// //2]

// var students = [
//     { name: "Rahul", marks: 80 },
//     { name: "Mahir", marks: 90 },
//     { name: "Arjun", marks: 75 }
// ];

// console.log("Q2 Second Student:", students[1].name);

// // Mahir


// //3]

// students.push({
//     name: "Riya",
//     marks: 88
// });

// students[0].marks = 95;

// console.log("Q3 Students:", students);


// //4]

// var batch = {
//     batchName: "BCA Semester 1",

//     students: [
//         { name: "Rahul", marks: 80 },
//         { name: "Mahir", marks: 90 }
//     ]
// };

// console.log("Q4 First Student:", batch.students[0].name);


// //5]

// var student = {
//     name: "Rohan",
//     address: { city: "Pune", pincode: 411001}
// };
// console.log("Q5 Before:", student.address.city);
// student.address.city = "Mumbai";
// console.log("Q5 After:", student.address.city);

// // Pune
// // Mumbai


// //6]

// var students = [
//     { name: "Meera", marks: 88 },
//     { name: "Kabir", marks: 76 }
// ];

// students.push({
//     name: "Ananya",
//     marks: 92
// });

// console.log("Q6:", students[2].name);

// // Ananya


// //7]

// // A nested object is an object that contains another object as one of its properties.

// // An array of objects stores multiple related records.
// // Example: A list of students, where each student has a name and marks.


// // SECTION 8 (ADDITIONAL): NESTED OBJECTS, ARRAYS OF OBJECTS & COMPLEX STRUCTURES


// // A. NESTED OBJECTS

// //1]

// var book = {
//     title: "JavaScript Basics",

//     publisher: {
//         name: "ABC Publications",
//         year: 2025
//     }
// };

// console.log("Additional A Q1:", book.publisher.name);


// //2]

// var order = {
//     orderId: 101,

//     customer: {
//         name: "Kabir",

//         address: {
//             city: "Pune",
//             pincode: 411001
//         }
//     }
// };

// order.customer.address.city = "Hyderabad";
// order.customer.address.landmark = "City Mall";

// console.log("Additional A Q2:", orde);


// //3]

// var hotel = {
//     name: "Sea View",

//     location: {
//         city: "Goa",
//         pincode: 403001,
//         state: "Goa"
//     }
// };

// delete hotel.location.pincode;

// console.log("Additional A Q3:", hotel);


// //4]

// var movie = {
//     title: "Inception",

//     details: {
//         director: "Nolan",
//         year: 2010
//     }
// };

// movie.details.year = 2010;
// movie.details.rating = 8.8;

// console.log("Additional A Q4:", movie.details);

// // { director: "Nolan", year: 2010, rating: 8.8 }


// //6]

// var product = {
//     id: 501,

//     info: {
//         brand: "Sony",
//         price: 45000
//     }
// };

// delete product.info.price;

// console.log("Additional A Q5 Brand:", product.info.brand);
// console.log("Additional A Q5 Price:", product.info.price);

// // Sony
// // undefined


// // B. ARRAYS OF OBJECTS

// //1]

// var books = [
//     { title: "Atomic Habits", price: 400 },
//     { title: "Deep Work", price: 350 },
//     { title: "Ikigai", price: 300 },
//     { title: "The Alchemist", price: 450 }
// ];

// console.log("Additional B Q1 Third Book:", books[2].title);

// // Ikigai


// //2]

// var products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Tablet", price: 15000 }
// ];

// products.push({
//     name: "Smartwatch",
//     price: 8000
// });

// products[0].price = 55000;

// console.log("Additional B Q2:", products);


// //3]

// var movies = [
//     { title: "Interstellar", rating: 8.6 },
//     { title: "Inception", rating: 8.8 },
//     { title: "Tenet", rating: 7.5 },
//     { title: "Dunkirk", rating: 7.8 },
//     { title: "Gravity", rating: 8.7 }
// ];

// var goodMovies = movies.filter(function(movie) {
//     return movie.rating >= 8;
// });

// goodMovies.sort(function(a, b) {
//     return b.rating - a.rating;
// });

// console.log("Additional B Q3:", goodMovies);


// //4]

// var cars = [
//     { brand: "Hyundai", price: 900000 },
//     { brand: "Tata", price: 750000 },
//     { brand: "Honda", price: 1100000 },
//     { brand: "Maruti", price: 650000 }
// ];

// cars.sort(function(a, b) {
//     return a.price - b.price;
// });

// console.log("Additional B Q4:", cars);


// //5]

// var courses = [
//     { name: "HTML", fees: 3000 },
//     { name: "CSS", fees: 2500 },
//     { name: "JavaScript", fees: 5000 },
//     { name: "React", fees: 7000 }
// ];

// var totalFees = 0;

// for (var i = 0; i < courses1.length; i++) {
//     totalFees = totalFees + courses[i].fees;
// }

// var averageFees = totalFees / courses.length;

// console.log("Additional B Q5 Total Fees:", totalFees);
// console.log("Additional B Q5 Average Fees:", averageFees);

// // Total Fees: 17500
// // Average Fees: 4375


// //6]

// var books = [
//     { title: "Atomic Habits", price: 400 },
//     { title: "Deep Work", price: 350 }
// ];

// books.push({
//     title: "Ikigai",
//     price: 300
// });

// books[0].price = 450;

// console.log("Additional B Q6 Title:", books[2].title);
// console.log("Additional B Q6 Price:", books[0].price);

// // Ikigai
// // 450


// //7]

// var orders = [
//     { id: 1, amount: 1500 },
//     { id: 2, amount: 2200 },
//     { id: 3, amount: 1800 }
// ];

// var result = [];

// for (var i = 0; i < orders.length; i++) {
//     if (orders[i].amount > 1600) {
//         result.push(orders[i]);
//     }
// }

// console.log("Additional B Q7:", result.length);

// // 2


// // C. OBJECTS INSIDE OBJECTS AND ARRAYS

// //1]

// var library = {
//     name: "City Library",

//     books: [
//         { title: "JavaScript", author: "John" },
//         { title: "Python", author: "David" }
//     ]
// };

// console.log("Additional C Q1 Author:", library.books[1].author);


// //2]

// var store = {
//     name: "Tech World",

//     customers: [
//         { name: "Ravi", city: "Delhi" },
//         { name: "Sneha", city: "Jaipur" },
//         { name: "Harsh", city: "Mumbai" }
//     ]
// };

// console.log("Additional C Q2:", store.customers[1].city);

// // Jaipur


// //3]

// var shop = {
//     shopName: "Gadget Hub",

//     items: [
//         { name: "Mouse", price: 800 },
//         { name: "Keyboard", price: 1500 },
//         { name: "Monitor", price: 12000 }
//     ]
// };

// shop.items[1].price = 1800;

// console.log("Additional C Q3:", shop.items);


// //4]

// var college = {
//     name: "Code Institute",

//     batches: [
//         { id: "A1", strength: 30 },
//         { id: "B1", strength: 25 }
//     ]
// };

// college.batches[1].strength = 28;

// console.log("Additional C Q4 ID:", college.batches[1].id);
// console.log("Additional C Q4 Strength:", college.batches[1].strength);

// // B1
// // 28


// //5]

// var platform = {
//     name: "LearnHub",

//     courses: [
//         { title: "Python", duration: 40 },
//         { title: "Java", duration: 50 },
//         { title: "C++", duration: 45 }
//     ]
// };

// var totalDuration = 0;

// for (var i = 0; i < platform.courses.length; i++) {
//     totalDuration = totalDuration + platform.courses[i].duration;
// }

// console.log("Additional C Q5 Total:", totalDuration);

// // 135


// // EXTRA MIXED QUESTIONS: FILTERING & SORTING

// //6]

// var products = [
//     { name: "Headphones", price: 2500 },
//     { name: "Smartwatch", price: 8000 },
//     { name: "Speaker", price: 3500 },
//     { name: "Camera", price: 22000 },
//     { name: "Powerbank", price: 1500 }
// ];

// var filteredProducts = products.filter(function(product) {
//     return product.price < 20000;
// });

// filteredProducts.sort(function(a, b) {
//     return a.price - b.price;
// });

// console.log("Extra Q6:", filteredProducts);

// // Sorted order:
// // Powerbank, Headphones, Speaker, Smartwatch


// //7]

// var movies = [
//     { title: "Avatar", rating: 7.8 },
//     { title: "Endgame", rating: 8.4 },
//     { title: "Joker", rating: 8.4 },
//     { title: "Tenet", rating: 7.4 },
//     { title: "Dune", rating: 8.0 }
// ];

// movies.sort(function(a, b) {
//     return b.rating - a.rating;
// });

// var movieTitles = [];

// for (var i = 0; i < movies.length; i++) {
//     if (movies[i].rating >= 8) {
//         movieTitles.push(movies[i].title);
//     }
// }

// console.log("Extra Q7 Sorted Movies:", movies);
// console.log("Extra Q7 Movie Titles:", movieTitles);

// // Movie titles:
// // Endgame, Joker, Dune
