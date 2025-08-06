const vincent = {
    Name: "vincent",
     age:  30,
     email: "vinccent@FileSystemWritableFileStream.com",
     phonenumber: '09067579783',
     address: "Akure Nigeria",
     canswim: true,
     Hobbies:['swimming','teaching','dancing'],
     origin :{
        state: "imo state",
        father: "Emma",
        fatherAge: 50
     },
     relationship: "single",

}

console.log(vincent);
const totalage = vincent.age + vincent.origin.fatherAge
console.log(totalage);

console.log( typeof vincent.address);



//nex//

let a =10, b=3;
console.log(a + b, a - b, a * b, a / b, a % b);


//assignment operators//
let x = 5;
x += 3;
console.log(x);


//Assignments// Ternary operators

let userage =18
let vote = userage >= 18 ? "yes" : "no";
console.log(vote);

if (age >=18) {
    console.log("can vote")
}
else {
    console.log("cannot vote")
}