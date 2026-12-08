//if statement
let age = 40;
if (age > 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

let score = 40;

if(score >= 70){
    console.log("Grade A");
}else if(score >= 60 && score < 70){ //60-69
    console.log("Grade B");
}else if(score >= 50 && score < 60){ //50-59
    console.log("Grade C");
}else{
    console.log("Grade F");
}


let signUpName = "Esther";
let signUpPassword = "12234567";

if(signUpName === "Esther" && signUpPassword === "12234567"){
    console.log(`Welcome ${signUpName}`); 
}else {
    console.log("Invalid credentials"); 
}

let votersCard= true;
let citizen =true;

if(votersCard && citizen){
    console.log("You are eligible to vote");
}else if(!votersCard){
    console.log("Get a voters card");
}else if(!citizen){
    console.log("Get the right citizenship");
}else {
    console.log("You are not eligible to vote");
}

//classwork
/*
write a condtion that prints "you are male" if the gender is male
print "you are female" if the gender is female
print "you are trans" if the gender is otherwise
*/

let gender2 = "male"
if(gender2 !== "male"){
    console.log("you are not a male")
    console.log("you are not a male")
    console.log("you are not a male")
    console.log("you are not a male")
}

// if(condition){
//     //statement to be executed
// }