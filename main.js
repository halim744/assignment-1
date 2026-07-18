//Q1:
// let STR = "123";
// let num = Number(STR)+7;
// console.log(num);
//==================================================================
//Q2:
// let value =true;
// value ? console.log("valid"):console.log("Invalid")
// =============================================================
//Q3:
// for(let i=0 ;i<=10; i++){
//     if(i%2==0){
//         continue;
//     }
//     console.log(i);

// }
//===============================================
//Q4:
// let arr=[1,2,3,4,5];
//  const evenNum =arr.filter((num)=>{
//     return num%2==0}
// )
// console.log(evenNum);
// =============================================
//Q5:
// let arr1=[1,2,3];
// let arr2=[4,5,6];
// let mergedArr=[...arr1 , ...arr2 ]
// console.log(mergedArr);
// ============================================
//Q6:
// let day=1
// switch(day){
//     case 1:console.log("sunday");
//     break;
//      case 2:console.log("monday");
//     break;
//      case 3 :console.log("tuesday");
//     break;
//     case 4:console.log("wednesday");
//     break;
//     case 5:console.log("thursday");
//     break;
//      case 6:console.log("friday");
//     break;
//       case 1:console.log("suterday");
//     break;
//     default: console.log("not available");

// }
// ===================================================
//Q7:
// let arr=["a","ab","abc"];
// let arrLength = arr.map((ele)=>ele.length);
// console.log(arrLength);
// ======================================================
//Q8:
// function divide(num){
//     if(num%3==0&&num%5==0){
//         console.log("Divisible by both 👌👍");


//     }else{
//  console.log("Never Divisible by both 😒🤦");
//     }
// }
// // divide(14)
//  divide(15)
//  ==========================================================
//Q9:
// // let square= (num)=>{ return num**2}
// //  or :
// let square= (num)=>{ return num*num}

// console.log( square(5));
//============================================================
//Q10:
// function GetInfo ({name, age}={}){

//  return (` ${name} is ${age} years old`);

// }
// const person={
//         name: 'John',
//          age: 25,
// }
// let res =GetInfo(person)
// console.log(res);

// ==========================================================
// //Q11:
//  function sum({num1,num2,num3,num4,num5}={}){
//  return num1+num2+num3+num4+num5;

//  }


//  let nums={
//     num1 :1,
//     num2:5,
//     num3:8,
//     num4:11,
//     num5:20,
//  }
//    const finalRes=sum(nums)
//  console.log(finalRes);
//  =========================================
// another answer Q11:

//  function sum(nums){
// let res = nums.reduce((previousValue,currentValue)=>{
//     return previousValue+currentValue
// })
// return res

//  }


//  let nums=[1,5,6,8,9,7,5]
//    const finalRes=sum(nums)
//  console.log(finalRes);
//  =============================================================
//Q12
// function checkNums(num) {
//     return new Promise((resolve, rejected) => {
//         setTimeout(() => {
//             if (num % 2 == 0) {
//                 resolve("sucsess")
//             }
//             else {
//                 rejected("failed")
//             }
//         }, 3000);
//     })

// }
// checkNums(4).then((massege) => {
//     console.log(massege);

// }).catch((erorr)=>{
// console.log(erorr);

// })
// ==========================================
//Q13:
// function findLargestNumber(nums){
//      let largestNum=nums[0]
//     for (let i = 1; i < nums.length; i++) {
//         if(nums[i]>largestNum){
//              largestNum=nums[i]
//         }



//     }
//     return largestNum;
// }
// let nums=[10,20,58,30,48,22];
// let finalRes=findLargestNumber(nums)
// console.log(finalRes);
// ===========================================
//Q14
// function returnKeys(data){
// return Object.keys(data)
// }
// let info={
//     name:"halim",
//     age:"28",
// }
// let finalRes=returnKeys(info);
// console.log(finalRes);
// ===================================================
//Q15
// function splitInto(str){
// return str.split(" ")
// }
// let name="abdelhalim saed abdelhalim";
// let finalRes=splitInto(name)
// console.log(finalRes);
// ===================================================
//QB. Part 2: Essay Questions 
//Q1:
//forEach : works by Asynchronous way i mean all iteration work with them in same seconde In contrast forof: works synchronous way
//wait every iteration to end we can notice that : in forEach we can not use braek forof we can
// forEach with array return (ele , index , array)
//EX:
// let data =[20,50,60]
// data.forEach((ele , index , arr) => {
//     console.log({ele , index , arr, time:Date.now()});

// });
// for (ele of data){
//             console.log(ele);
//             // break;


// }
//===========================================================
//Q2:
// Hoisting is behavior of JavaScript to move declarations to the top of their scope before execution.
// by the way:
// var is hoisted and initialized with undefined.
// let and const are hoisted too, but they are not initialized that called "Temporal Dead Zone"
//Temporal Dead Zone is behavior JavaScript use it to hosting let and const and it mean i see them but i can not acsses 
//in hoisting with var the erorr is undefind 
//in hoisting with let and const is Cannot access 'x' before initialization
// Ex:
// console.log(num1);

// let num1=5;
// console.log(num2);

// let num2=5;
// function also has been hoisted by declaration 
//Ex:
// console.log(sum(2,3));


// function sum (num1, num2){
// return num1+num2
// }
// ============================================================
//Q3
// "==" compare only value and convert the tybe by "type coercion"
//Ex: 
// let num1=1;
// let num2="1";
// if (num1==num2){
//     console.log("sucsses");

// }
// "===" compare  value and data tybe and doesn't convert the tybe by "type coercion"
//Ex:
// let num1=1;
// let num2="1";
// if (num1===num2){
//     console.log("sucsses");
// }
// else{console.log("faild");
// }
//=====================================================================================
//Q4
// try-atch is used to handle errors in JavaScript.
// The code inside the try block is executed.
// If an error has happened, JavaScript handle it in the  catch scop.
// This prevents the program from crashing in async operations..
//Ex:
// let users = [
//     {
//     name: "halim",
//     email: "halim@gmail.com",
//     password: "12345",

// }
// ]
// function findUser(email) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let account = users.find((user) => {
//                 return user.email == email;
//             })
//             if (!account) {
//                 console.log("agry yla ");
//                 reject("agry yla")

//             } else {
//                 console.log("amaaan 😍", { account });
//                 resolve(account);

//             }
//         }, 5000);
//     })
// }

// async function login(email, password) {

//       const account= await findUser(email)
//       console.log({account});

// }
// login("halim@gmail.com","123")
//in this ex the programe can't handle the error and exit with error 
// but by try-catch it can :
//  let users = [
//     {
//     name: "halim",
//     email: "halim@gmail.com",
//     password: "12345",

// }
// ]
// function findUser(email) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let account = users.find((user) => {
//                 return user.email == email;
//             })
//             if (!account) {
//                 console.log("agry yla ");
//                 reject("agry yla")

//             } else {
//                 console.log("amaaan 😍", { account });
//                 resolve(account);

//             }
//         }, 5000);
//     })
// }

// async function login(email, password) {
//       try {
//       const account= await findUser(email)
//       console.log({account});




// } catch (error) {
//     console.log(error);

// }

// }
// login("halim@gmail.com","123")
// =================================================================
//Q5:
//type conversion is behavior we do it as a human to handle data tybe like 
//ex:
// let STR = "123";
// let num = Number(STR)+7;
// console.log(num);
//but Type Coercion JavaScript convert it automatically like
//ex:
// console.log("11" + 7); 
// console.log("11" - 7);
//==================================================================================
