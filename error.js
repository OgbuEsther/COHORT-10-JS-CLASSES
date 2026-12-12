try {
  // Code that might fail goes here
  let result = 10 / 0;
  console.log(result);
  undefinedFunction(); // This will cause an error!
  console.log("This line will NOT run.");
} catch (error) {
  // This runs ONLY if something goes wrong
  console.log("An error occurred: " + error.message);
  console.log("Error name is : " + error.name);
//   console.log("Error stack trace: " + error.stack);
} finally {
  console.log("Loading complete. Closing connection."); // ALWAYS runs
}

console.log("The program continues here.");



//CUSTOM ERRORS
function registerStudent(name, age) {
    try {
        if (!name || name.trim() === "") {
            throw new Error("Name cannot be empty!");
        }
        if (age < 16 || age > 60) {
            throw new Error("Age must be between 16 and 60. Got: " + age);
        }
        console.log("Student registered: " + name + ", Age: " + age);
    } catch (error) {
        console.log("Registration failed: " + error.message);
    }
}

registerStudent("Bola Okafor", 22); // Student registered: Bola Okafor, Age: 22
registerStudent("", 22);            // Registration failed: Name cannot be empty!
registerStudent("Kemi", 12);        // Registration failed: Age must be between 16 and 60.

