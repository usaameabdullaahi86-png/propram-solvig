// QUESTION 1
// let student1 = {
//     name: "Usaama Abdullahi",
//     age: 20,
//     major: "Computer Science",
//     grade: "A"
// };
// console.log(student1);


// QUESTION 2
// let car = {
//     brand: "Toyota",
//     model: "Corolla",
//     color: "Blue",
//     year: 2023
// };
// console.log(car.brand);
// console.log(car.model);


// QUESTION 3
// let book = {
//     title: "The Great Gatsby",
//     author: "Usaama Abdullahi",
//     pages: 180,
//     genre: "Fiction"
// };
// console.log(book["title"]);
// console.log(book["author"]);


// QUESTION 4
// let student2 = {
//     name: "Usaama Abdullahi",
//     age: 20,
//     major: "Computer Science",
//     grade: "B"
// };
// student2.age = 21;
// student2.grade = "A";
// console.log(student2);


// QUESTION 5
// let customer = {
//     name: "Usaama Abdullahi",
//     phone: "612084882",
//     city: "Mogadishu"
// };
// customer["city"] = "Hargeisa";
// console.log(customer);


// QUESTION 6
// let student3 = {
//     name: "Usaama Abdullahi",
//     major: "Data Science"
// };
// student3.nationality = "Somali";
// student3["phoneNumber"] = "612084882";
// console.log(student3);


// QUESTION 7
// let student4 = {
//     name: "Usaama Abdullahi",
//     age: 22,
//     major: "Information Technology",
//     greet: function() {
//         console.log("Hello, my name is " + this.name);
//     }
// };
// student4.greet();


// QUESTION 8
// let bankAccount = {
//     holderName: "Usaama Abdullahi",
//     balance: 2500,
//     showBalance: function() {
//         console.log(this.holderName);
//         console.log(this.balance);
//     }
// };
// bankAccount.showBalance();


// QUESTION 9
// let product1 = {
//     name: "Laptop",
//     price: 750,
//     quantity: 10,
//     calculateTotal: function() {
//         return this.price * this.quantity;
//     }
// };
// console.log(product1.calculateTotal());


// QUESTION 10
// let employee1 = {
//     name: "Usaama Abdullahi",
//     position: "Developer",
//     department: "IT",
//     salary: 900
// };
// for (let key in employee1) {
//     console.log(key, employee1[key]);
// }


// QUESTION 11
// let student5 = {
//     name: "Usaama Abdullahi",
//     age: 21,
//     major: "Computer Science",
//     grade: "A"
// };
// console.log(Object.keys(student5));


// QUESTION 12
// let student6 = {
//     name: "Usaama Abdullahi",
//     age: 20,
//     major: "Data Science",
//     grade: "B"
// };
// console.log(Object.values(student6));


// QUESTION 13
// let product2 = {
//     name: "Phone",
//     price: 350,
//     category: "Electronics",
//     stock: 20
// };
// console.log(Object.entries(product2));


// QUESTION 14
// let student7 = {
//     name: "Usaama Abdullahi",
//     age: 21,
//     major: "Computer Science",
//     courses: ["JavaScript", "Python", "SQL"]
// };
// console.log(student7.name);
// console.log(student7.courses);


// QUESTION 15
// let employee2 = {
//     name: "Usaama Abdullahi",
//     position: "Data Analyst",
//     skills: ["Python", "SQL", "Excel", "Power BI"]
// };
// console.log(employee2.name);
// console.log(employee2.skills);


// QUESTION 16
// let restaurant = {
//     name: "Usaama Abdullahi Restaurant",
//     location: "Mogadishu",
//     menu: ["Rice", "Pasta", "Chicken", "Fish"]
// };
// console.log(restaurant.name);
// console.log(restaurant.menu[0]);
// console.log(restaurant.menu[3]);


// QUESTION 17
// let student8 = {
//     name: "Usaama Abdullahi",
//     courses: ["Statistics", "Python", "Machine Learning", "Database"]
// };
// student8.courses.push("NLP");
// student8.courses[3] = "SQL";
// console.log(student8.courses);


// QUESTION 18
// let student9 = {
//     name: "Usaama Abdullahi",
//     address: {
//         city: "Mogadishu",
//         district: "Hodan",
//         street: "Makaar"
//     }
// };
// console.log(student9.name);
// console.log(student9.address.city);


// QUESTION 19
// let customer2 = {
//     name: "Usaama Abdullahi",
//     account: {
//         accountNumber: "ACC5001",
//         accountType: "Savings",
//         balance: 3200
//     }
// };
// console.log(customer2.name);
// console.log(customer2.account.balance);


// QUESTION 20
// let employee3 = {
//     name: "Usaama Abdullahi",
//     position: "IT Manager",
//     contact: {
//         phone: "612084882",
//         email: "usaama@company.com"
//     }
// };
// employee3.contact.phone = "612084882";
// console.log(employee3.contact);


// QUESTION 21
// let student10 = {
//     name: "Usaama Abdullahi",
//     studentId: "S001",
//     courses: ["JavaScript", "Database", "Networking"],
//     address: {
//         city: "Mogadishu",
//         district: "Wadajir"
//     }
// };
// console.log(student10.name);
// console.log(student10.courses);
// console.log(student10.address.city);


// QUESTION 22
// let product3 = {
//     name: "Laptop",
//     price: 900,
//     features: ["8GB RAM", "256GB SSD", "Core i5"],
//     supplier: {
//         name: "SomTech",
//         country: "Somalia"
//     }
// };
// console.log(product3.name);
// console.log(product3.features);
// console.log(product3.supplier);


// QUESTION 23
// function Student(name, age, major) {
//     this.name = name;
//     this.age = age;
//     this.major = major;
// }
// let student11 = new Student("Usaama Abdullahi", 20, "Computer Science");
// let student12 = new Student("Usaama Abdullahi", 22, "Data Science");
// console.log(student11);
// console.log(student12);


// QUESTION 24
// class Car {
//     constructor(brand, year) {
//         this.brand = brand;
//         this.year = year;
//     }
//     showInfo() {
//         console.log(this.brand, this.year);
//     }
// }
// let car1 = new Car("Toyota", 2022);
// let car2 = new Car("BMW", 2024);
// car1.showInfo();
// car2.showInfo();


// QUESTION 25
// let jsonData = '{"name":"Usaama Abdullahi","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

// let student13 = JSON.parse(jsonData);
// console.log(student13.name);
// console.log(student13.courses);

// student13.university = "Jamhuriya University";

// let newJSON = JSON.stringify(student13);
// console.log(newJSON);


         