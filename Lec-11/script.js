// {
// 	let a=10;
// 	var b=20;
// 	const c = 30

// 	console.log(a)
// 	console.log(b)
// 	console.log(c)
// }


// console.log(age)
// let age = 10;
// o/p-> ReferenceError: Cannot access 'age' before initialization


console.log(age)
var age = 10;
// o/p-> undefined
// var is hoisted and initialized with undefined
// let and const are hoisted but not initialized
// so if we try to access them before initialization we get ReferenceError
// var is function scoped
// let and const are block scoped
// Hoisting -> in hostinfg it appears the declaration of all vaiable, fucntion and class are moved to the top of their scope before code executionan






// const age;
var age = undefined


// function sum(){
//     let a = 10;
//     var b = 20;
//     const c = 30

//     // console.log(b)
//     // console.log(c)
// }

// console.log(b)

function sum(){

    let a = 10;

    if(a == 10){
        var b = 20;
        console.log(a)
    }
    console.log(b)
}
// console.log(b);

// sum();

// const age = 24;
// age = 34;

// const salary;

// salary = 40000;

// var name = "abcd";
// var name = 45


console.log(age);

var age = 25

//Hoisting --> In hoisting it appears that the declaration of all varaible, 
// function and object move to top of the code

// TDZ --> temporal dead zone 




