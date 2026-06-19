// Employee Registration

let employeeName = "Naveen";
const employeeID = "EMP101";
let department = "Development";
let salary = 50000;
const isPermanentEmployee = true;

console.log(`Employee Details
----------------
Name       : ${employeeName}
ID         : ${employeeID}
Department : ${department}
Salary     : ${salary}
Permanent  : ${isPermanentEmployee}`);

console.log("-----------------------------------------------------");
console.log("-----------------------------------------------------");
console.log("Task2 -- Employee Skills");

const skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

console.log("First Skill :", skills[0]);
console.log("Third Skill :", skills[2]);
console.log("Last Skill  :", skills[skills.length - 1]);
console.log("Total Skills:", skills.length);

console.log("-----------------------------------------------------");
console.log("-----------------------------------------------------");
console.log("Task3 -- Company Object");

const company = {
    companyName: "Tech Solutions",
    location: "Chennai",
    employees: 150,
    technologies: ["HTML", "CSS", "JavaScript", "React"]
};

console.log(`Company Name      : ${company.companyName}`);
console.log(`Location          : ${company.location}`);
console.log(`Second Technology : ${company.technologies[1]}`);
console.log(`Total Technologies: ${company.technologies.length}`);


console.log("-----------------------------------------------------");
console.log("-----------------------------------------------------");
console.log("Task4 -- Salary Calculator");

let basicSalary = 30000;
let bonus = 5000;

let totalSalary = basicSalary + bonus;
let tax = totalSalary * 0.10; // 10% tax
let finalSalary = totalSalary - tax;

console.log(`Salary Details
--------------
Basic Salary : ${basicSalary}
Bonus        : ${bonus}
Total Salary : ${totalSalary}
Tax (10%)    : ${tax}
Final Salary : ${finalSalary}`);

console.log("-----------------------------------------------------");
console.log("-----------------------------------------------------");
console.log("Task5 -- Attendance Checker");

let attendance = 92;

let result = attendance >= 75
    ? "Eligible for Exam"
    : "Not Eligible";

console.log(`Attendance : ${attendance}%`);
console.log(`Status     : ${result}`);

console.log("-----------------------------------------------------");
console.log("-----------------------------------------------------");
console.log("Task6 -- Login Verification");

let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}

console.log("-----------------------------------------------------");
console.log("-----------------------------------------------------");
console.log("Task7 -- Product Billing");

let productName = "Laptop";
let productPrice = 45000;
let quantity = 2;

let totalBill = productPrice * quantity;

console.log(`Product  : ${productName}

Price    : ${productPrice}

Quantity : ${quantity}

Total    : ${totalBill}`);

console.log("-----------------------------------------------------");
console.log("-----------------------------------------------------");
console.log("Task8 -- Increment & Decrement");

let visitors = 100;

// Pre Increment: value increases first, then gets printed
console.log("Pre Increment :", ++visitors); // 101

// Post Increment: current value is printed first, then increases
console.log("Post Increment:", visitors++); // 101
console.log("Value After Post Increment:", visitors); // 102

// Pre Decrement: value decreases first, then gets printed
console.log("Pre Decrement :", --visitors); // 101

// Post Decrement: current value is printed first, then decreases
console.log("Post Decrement:", visitors--); // 101
console.log("Value After Post Decrement:", visitors); // 100

console.log("-----------------------------------------------------");
console.log("-----------------------------------------------------");
console.log("Task9 -- Comparison Checker");

console.log(10 == "10");     // true
console.log(10 === "10");    // false
console.log(20 != "20");     // false
console.log(20 !== "20");    // true
console.log(5 < 10);         // true
console.log(15 >= 20);       // false
console.log(100 <= 100);     // true



console.log("-----------------------------------------------------");
console.log("-----------------------------------------------------");
console.log("Task10 == User Integration");
alert("Welcome to Stackly Employee Portal");

let employeeName2 = prompt("Employee Name");
let employeeAge2 = prompt("Employee Age");

let joinCompany = confirm("Do you want to join our company?");

(joinCompany===true)? alert('Welcome ${employeeName2}!'): alert("Thank You");


console.log("-----------------------------------------------------");
console.log("-----------------------------------------------------");
console.log("Final Challenge == Combine Everything");

// Employee Object
const employee = {
    name: "Naveen",
    id: "EMP101",
    department: "Development",
    experience: 3,
    salary: 50000,
    company: "Stackly IT",
    location: "Coimbatore"
};

// Skills Array
const skills2 = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

// Attendance
const attendance2 = 92;

// Bonus Calculation
const bonus2 = 5000;

// Final Salary Calculation
const finalSalary2 = employee.salary + bonus;

// Exam Status
const examStatus = attendance >= 75 ? "Eligible" : "Not Eligible";

// Login Status
const loginStatus = "Success";

// Final Output
console.log(`
==============================
     EMPLOYEE PORTAL
==============================

Employee Name : ${employee.name}

Employee ID   : ${employee.id}

Department    : ${employee.department}

Experience    : ${employee.experience} Years

Salary        : ₹${employee.salary}

Bonus         : ₹${bonus}

Final Salary  : ₹${finalSalary}

Skills        : ${skills.join(", ")}

Attendance    : ${attendance}%

Exam Status   : ${examStatus}

Login Status  : ${loginStatus}

Company       : ${employee.company}

Location      : ${employee.location}

==============================
`);
