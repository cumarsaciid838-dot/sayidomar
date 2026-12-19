
=== Question 1 ===
Name: Ali
Age: 20
Major: Computer Science
Grade: A

=== Question 2 ===
Brand: Toyota
Model: Corolla

=== Question 3 ===
Title: The Great Gatsby
Author: F. Scott Fitzgerald

=== Question 4 ===
{
  "name": "Ali",
  "age": 21,
  "major": "Computer Science",
  "grade": "A"
}

=== Question 5 ===
{
  "name": "Hodan",
  "phone": "0612345678",
  "city": "Hargeisa"
}

=== Question 6 ===
{
  "name": "Amina",
  "major": "Data Science",
  "nationality": "Somali",
  "phoneNumber": "0615555555"
}

=== Question 7 ===
Hello, my name is Ahmed

=== Question 8 ===
Mohamed's balance is $2500

=== Question 9 ===
Total value: $7500

=== Question 10 ===
name: Fatima
position: Developer
department: IT
salary: 900

=== Question 11 ===
[
  "name",
  "age",
  "major",
  "grade"
]

=== Question 12 ===
[
  "Maryan",
  20,
  "Data Science",
  "B"
]

=== Question 13 ===
name: Phone
price: 350
category: Electronics
stock: 20

=== Question 14 ===
Name: Ahmed
Courses: JavaScript, Python, SQL

=== Question 15 ===
Name: Hodan
Skills: Python, SQL, Excel, Power BI

=== Question 16 ===
Restaurant: Hodan Restaurant
First item: Rice
Last item: Fish

=== Question 17 ===
{
  "name": "Amina",
  "courses": [
    "Statistics",
    "Python",
    "Machine Learning",
    "SQL",
    "NLP"
  ]
}

=== Question 18 ===
Name: Abdullahi
City: Mogadishu

=== Question 19 ===
Name: Khadra
Account balance: $3200

=== Question 20 ===
Updated contact: {
  "phone": "0619988776",
  "email": "hassan@company.com"
}

=== Question 21 ===
Name: Mohamed
Second course: Database
City: Mogadishu

=== Question 22 ===
Product: Laptop
Features: 8GB RAM, 256GB SSD, Core i5
Supplier: SomTech

=== Question 23 ===
{
  "name": "Ali",
  "age": 20,
  "major": "Computer Science"
}
{
  "name": "Amina",
  "age": 22,
  "major": "Data Science"
}

=== Question 24 ===
Brand: Toyota, Year: 2022
Brand: BMW, Year: 2024

=== Question 25 ===
Name: Ahmed
Courses: JavaScript, Python, SQL
Updated JSON: {"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"],"university":"Jamhuriya University"}
Answer Code (answers.js)
// ============================================================
// JavaScript Objects — 25 Practice Questions (Answers)
// Chapter 04 • Data Structures in JavaScript
// Run with: node answers.js
// ============================================================

// ------------------------------------------------------------
// Question 1: Create a student object for "Ali" and display
// all the student's information.
// ------------------------------------------------------------
console.log("=== Question 1 ===");
const student1 = {
  name: "Ali",
  age: 20,
  major: "Computer Science",
  grade: "A",
};
console.log("Name:", student1.name);
console.log("Age:", student1.age);
console.log("Major:", student1.major);
console.log("Grade:", student1.grade);

// ------------------------------------------------------------
// Question 2: Car object — display brand and model using
// dot notation.
// ------------------------------------------------------------
console.log("\n=== Question 2 ===");
const car = {
  brand: "Toyota",
  model: "Corolla",
  color: "Blue",
  year: 2023,
};
console.log("Brand:", car.brand);
console.log("Model:", car.model);

// ------------------------------------------------------------
// Question 3: Book object — display title and author using
// bracket notation.
// ------------------------------------------------------------
console.log("\n=== Question 3 ===");
const book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  pages: 180,
  genre: "Fiction",
};
console.log("Title:", book["title"]);
console.log("Author:", book["author"]);

// ------------------------------------------------------------
// Question 4: Change age to 21 and grade to "A" using
// dot notation.
// ------------------------------------------------------------
console.log("\n=== Question 4 ===");
const student4 = {
  name: "Ali",
  age: 20,
  major: "Computer Science",
  grade: "B",
};
student4.age = 21;
student4.grade = "A";
console.log(student4);

// ------------------------------------------------------------
// Question 5: Change the city to "Hargeisa" using
// bracket notation.
// ------------------------------------------------------------
console.log("\n=== Question 5 ===");
const customer5 = {
  name: "Hodan",
  phone: "0612345678",
  city: "Mogadishu",
};
customer5["city"] = "Hargeisa";
console.log(customer5);

// ------------------------------------------------------------
// Question 6: Add nationality using dot notation and
// phoneNumber using bracket notation.
// ------------------------------------------------------------
console.log("\n=== Question 6 ===");
const student6 = {
  name: "Amina",
  major: "Data Science",
};
student6.nationality = "Somali"; // dot notation
student6["phoneNumber"] = "0615555555"; // bracket notation
console.log(student6);

// ------------------------------------------------------------
// Question 7: Add a greet() method that uses this.name.
// ------------------------------------------------------------
console.log("\n=== Question 7 ===");
const student7 = {
  name: "Ahmed",
  age: 22,
  major: "Information Technology",
  greet: function () {
    console.log("Hello, my name is " + this.name);
  },
};
student7.greet();

// ------------------------------------------------------------
// Question 8: bankAccount with a showBalance() method.
// ------------------------------------------------------------
console.log("\n=== Question 8 ===");
const bankAccount = {
  holderName: "Mohamed",
  balance: 2500,
  showBalance: function () {
    console.log(this.holderName + "'s balance is $" + this.balance);
  },
};
bankAccount.showBalance();

// ------------------------------------------------------------
// Question 9: product with calculateTotal() method.
// ------------------------------------------------------------
console.log("\n=== Question 9 ===");
const product9 = {
  name: "Laptop",
  price: 750,
  quantity: 10,
  calculateTotal: function () {
    return this.price * this.quantity;
  },
};
console.log("Total value: $" + product9.calculateTotal());

// ------------------------------------------------------------
// Question 10: Use a for...in loop to display every
// key and value.
// ------------------------------------------------------------
console.log("\n=== Question 10 ===");
const employee10 = {
  name: "Fatima",
  position: "Developer",
  department: "IT",
  salary: 900,
};
for (let key in employee10) {
  console.log(key + ": " + employee10[key]);
}

// ------------------------------------------------------------
// Question 11: Use Object.keys() to display all
// property names.
// ------------------------------------------------------------
console.log("\n=== Question 11 ===");
const student11 = {
  name: "Hassan",
  age: 21,
  major: "Computer Science",
  grade: "A",
};
console.log(Object.keys(student11));

// ------------------------------------------------------------
// Question 12: Use Object.values() to display all
// property values.
// ------------------------------------------------------------
console.log("\n=== Question 12 ===");
const student12 = {
  name: "Maryan",
  age: 20,
  major: "Data Science",
  grade: "B",
};
console.log(Object.values(student12));

// ------------------------------------------------------------
// Question 13: Use Object.entries() to display every
// key and its value.
// ------------------------------------------------------------
console.log("\n=== Question 13 ===");
const product13 = {
  name: "Phone",
  price: 350,
  category: "Electronics",
  stock: 20,
};
for (let [key, value] of Object.entries(product13)) {
  console.log(key + ": " + value);
}

// ------------------------------------------------------------
// Question 14: Student with a courses array — display the
// student's name and all courses.
// ------------------------------------------------------------
console.log("\n=== Question 14 ===");
const student14 = {
  name: "Ahmed",
  age: 21,
  major: "Computer Science",
  courses: ["JavaScript", "Python", "SQL"],
};
console.log("Name:", student14.name);
console.log("Courses:", student14.courses.join(", "));

// ------------------------------------------------------------
// Question 15: Employee with a skills array — display the
// employee's name and the skills.
// ------------------------------------------------------------
console.log("\n=== Question 15 ===");
const employee15 = {
  name: "Hodan",
  position: "Data Analyst",
  skills: ["Python", "SQL", "Excel", "Power BI"],
};
console.log("Name:", employee15.name);
console.log("Skills:", employee15.skills.join(", "));

// ------------------------------------------------------------
// Question 16: Restaurant with a menu array — display the
// name and the first and last menu items.
// ------------------------------------------------------------
console.log("\n=== Question 16 ===");
const restaurant = {
  name: "Hodan Restaurant",
  location: "Mogadishu",
  menu: ["Rice", "Pasta", "Chicken", "Fish"],
};
console.log("Restaurant:", restaurant.name);
console.log("First item:", restaurant.menu[0]);
console.log("Last item:", restaurant.menu[restaurant.menu.length - 1]);

// ------------------------------------------------------------
// Question 17: Add "NLP" to the courses array and change
// "Database" to "SQL".
// ------------------------------------------------------------
console.log("\n=== Question 17 ===");
const student17 = {
  name: "Amina",
  courses: ["Statistics", "Python", "Machine Learning", "Database"],
};
student17.courses.push("NLP");
student17.courses[3] = "SQL";
console.log(student17);

// ------------------------------------------------------------
// Question 18: Student with a nested address object —
// display the student's name and city.
// ------------------------------------------------------------
console.log("\n=== Question 18 ===");
const student18 = {
  name: "Abdullahi",
  address: {
    city: "Mogadishu",
    district: "Hodan",
    street: "Makaar",
  },
};
console.log("Name:", student18.name);
console.log("City:", student18.address.city);

// ------------------------------------------------------------
// Question 19: Customer with a nested account object —
// display the customer's name and account balance.
// ------------------------------------------------------------
console.log("\n=== Question 19 ===");
const customer19 = {
  name: "Khadra",
  account: {
    accountNumber: "ACC5001",
    accountType: "Savings",
    balance: 3200,
  },
};
console.log("Name:", customer19.name);
console.log("Account balance: $" + customer19.account.balance);

// ------------------------------------------------------------
// Question 20: Employee with a nested contact object —
// change the phone number and display the updated contact.
// ------------------------------------------------------------
console.log("\n=== Question 20 ===");
const employee20 = {
  name: "Hassan",
  position: "IT Manager",
  contact: {
    phone: "0611122334",
    email: "hassan@company.com",
  },
};
employee20.contact.phone = "0619988776";
console.log("Updated contact:", employee20.contact);

// ------------------------------------------------------------
// Question 21: Display the student's name, second course,
// and city.
// ------------------------------------------------------------
console.log("\n=== Question 21 ===");
const student21 = {
  name: "Mohamed",
  studentId: "S001",
  courses: ["JavaScript", "Database", "Networking"],
  address: {
    city: "Mogadishu",
    district: "Wadajir",
  },
};
console.log("Name:", student21.name);
console.log("Second course:", student21.courses[1]);
console.log("City:", student21.address.city);

// ------------------------------------------------------------
// Question 22: Display the product name, all features,
// and supplier name.
// ------------------------------------------------------------
console.log("\n=== Question 22 ===");
const product22 = {
  name: "Laptop",
  price: 900,
  features: ["8GB RAM", "256GB SSD", "Core i5"],
  supplier: {
    name: "SomTech",
    country: "Somalia",
  },
};
console.log("Product:", product22.name);
console.log("Features:", product22.features.join(", "));
console.log("Supplier:", product22.supplier.name);

// ------------------------------------------------------------
// Question 23: Student constructor function — create two
// students and show how this stores each student's data.
// ------------------------------------------------------------
console.log("\n=== Question 23 ===");
function Student(name, age, major) {
  this.name = name;
  this.age = age;
  this.major = major;
}
const ali = new Student("Ali", 20, "Computer Science");
const amina = new Student("Amina", 22, "Data Science");
console.log(ali);
console.log(amina);

// ------------------------------------------------------------
// Question 24: Car class with a showInfo() method —
// create two cars and call the method for both.
// ------------------------------------------------------------
console.log("\n=== Question 24 ===");
class Car {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
  showInfo() {
    console.log("Brand: " + this.brand + ", Year: " + this.year);
  }
}
const toyota = new Car("Toyota", 2022);
const bmw = new Car("BMW", 2024);
toyota.showInfo();
bmw.showInfo();

// ------------------------------------------------------------
// Question 25: JSON — parse a JSON string, display name and
// courses, add a university property, then stringify back.
// ------------------------------------------------------------
console.log("\n=== Question 25 ===");
const jsonString =
  '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';
const student25 = JSON.parse(jsonString);
console.log("Name:", student25.name);
console.log("Courses:", student25.courses.join(", "));
student25.university = "Jamhuriya University";
const updatedJson = JSON.stringify(student25);
console.log("Updated JSON:", updatedJson);