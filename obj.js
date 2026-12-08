let studentData = {
    name : "Ada",
    age : 20,
    course : "Frontend Development",
}
console.log(studentData)

//accessing object properties
let student = {
    name: "Ngozi Adeyemi",
    age: 21,
    department: "Computer Science",
    isEnrolled: true
};
console.log(student.name);
console.log(student.age);
console.log(student.department);
console.log(student.isEnrolled);

//access with [""]
console.log(student["name"]);
console.log(student["age"]);
console.log(student["department"]);
console.log(student["isEnrolled"]);



//naming conventions in javascript
// 1. Use camelCase or snake_case for property names (variable names) and function names. For example: firstName, lastName, calculateTotal.
// 2. Use PascalCase for class names. For example: Person, Car, Student.
// 3. Use UPPERCASE for constants. For example: MAX_VALUE, PI, API_KEY.
// 4. Avoid using special characters or spaces in names. Stick to letters, numbers, and underscores.
// 5. Be descriptive and meaningful with your names to improve code readability.


let phone = {
    brand: "Samsung",
    model: "Galaxy S22",
    price: 350000
};

// ADD a new property
phone.color = "Phantom Black";
console.log(phone.color); 

// UPDATE an existing property
phone.price = 320000;
console.log(phone.price); 

// DELETE a property
delete phone.model;
console.log(phone.model); //undefined

console.log(phone);

//object destructuring
let employee = {
    name: "Tunde Balogun",
    role: "Frontend Developer",
    salary: 450000,
    city: "Lagos"
};

// Without destructuring (long way)
let name1 = employee.name;
let role1 = employee.role;
let salary1 = employee.salary;
let city1 = employee.city;
console.log(name1);
console.log(role1);
console.log(salary1);
console.log(city1);

// WITH destructuring (short and clean!)
const { name, role, salary , city } = employee;
const {name : fullName, role : jobRole} = employee; // renaming variables

console.log(fullName);
console.log(jobRole);
console.log(name);
console.log(role);   
console.log(salary);
console.log(city);



