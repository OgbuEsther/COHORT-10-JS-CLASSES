//functions without params
function add(){
    let a = 10
    let b = 20
    let c = a + b
    console.log(c)
}
add()
//function with params 
function add2(a , b){
    let c = a + b
    console.log(c)
}
add2(8 , 4)
add2(7, 3)

function displayName(name){
    console.log(`Hello ${name}`)
}
displayName("Esther")
displayName("Adebimpe")
displayName("Gift")
displayName("Uzoma")
displayName("Michelle")
displayName("Opara")

/**classwork
 * 
 * do the following:
 * subtraction of two numbers (Params)
 * division of two numbers (Params)
 * multiplication of two numbers (Params)
 * modulo of two numbers (Params)
 */


function greet(name){
    console.log(name)
    return `WELCOME TO OUR SITE DEAR ${name}`
    console.log("HIIIIII")
}

// const greet = function(name) {
//     return "Hi " + name;
// };


console.log(greet("Esther"))
console.log(greet("Uzoma"))
console.log(greet("Titi"))

function ageChecker(age){
    if(age >=18){
        return "You be Egbonnnn"
    }else {
        return "Small pikin"
    }
}

console.log(ageChecker(14))
console.log(ageChecker(16))
console.log(ageChecker(18))
console.log(ageChecker(24))


//ARROW FUNCTION 
//Regular: 
function multiply(a, b) { return a * b; }

//Expression:
const multiply2 = function(a, b) { return a * b; };

//Arrow:  
const multiply3 = (a, b) => {return a * b};
//arrow functions with one line
const oneLine = (name) => `HI!!! ${name}`
//arrow functions with one parameter
const double = num => num * 2;   

console.log(multiply3(4, 5))
console.log(oneLine("Samuel"))
console.log(double(4))


const grader =(score)=>{
    if(score>=70){
        return "Grade A"
    }else if(score >= 50){
        return "Grade B"
    }else if(score >= 30){
        return "Grade C"
    }else {
        return "Grade F"
    }
}
console.log(grader(75))
console.log(grader(2))
console.log(grader(44))
console.log(grader(23))

//global scope
let schoolfees;
const payFees = ()=>{
    schoolfees = 5000
    return schoolfees
}

console.log(payFees())
console.log("this is school fees" + schoolfees)

//local scope
const payFees2 =()=>{
    let schoolfees2 = 5000
    return schoolfees2
}
console.log(payFees2())
