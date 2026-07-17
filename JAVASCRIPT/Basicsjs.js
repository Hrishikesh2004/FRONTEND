
//........LOOPS...........


//for(let i=1; i<=5; i++){
//    console.log(i);
//}

//let i=1;
//while(i<=5){
  //  console.log("Hello World");
  //  i++;
//}

//let i=1;
//do{
   // console.log(i);
  //  i++;
//}while(i<=5);

// for(let i=1; i<=200; i++){
//    console.log(i);
//    if(i==10){
//        break; //>=loop ko yahi pr rok dega

//     }
// }

//for(let i=1; i<=10; i++){
  //  if(i==5){
    //    continue; //5 ko skip kr dega aur aage badh jaega
   // }
   // console.log(i);
 // }

// for(let i=1; i<=10; i++){
    
//         console.log(`5 * ${i} = ${5*i}`);
//     }


// 
// for(let i=1; i<=10; i++){
//     sum=sum+i;
// }
// console.log(sum);


// let n = prompt("Enter a number=");

// for(let i=1; i<=n; i++){
//   if(i%2==0){
//     console.log(`${i} is even`);
//   }
//   else{
//     console.log(`${i} is odd`);

//   }
// }

//to skip mumltiple of 3
 
// for(let i=1; i<=20; i++){
//   if(i%3==0)
//     continue;
//     console.log(i);
  
// }

//to print only first 5 odd numbers from 1 to 100

// let count=0;
// for(let i=1; i<=100; i++){
//   if(i%2==1){
//     count++;
//     console.log(i);
//   }
//   if(count==5)
//   break;
// }




//........FUNCTIONS...........


// >>>>>>>function statement<<<<<<
//  function add(){
  //  console.log("Hello World");
// }
//  add();

// >>>>>>>>function expression<<<<<<

// let fnc= function(){
//   console.log("Hello World");
// }
// fnc();

// >>>>>>fat arrow function<<<<<<

// let fnc=()=>{
//    console.log("Hello World");
//  }
//  fnc();

// function dance(v1){
//   console.log(`${v1} is dancing`);
// }
// dance("Hrishikesh");
// dance("Rohit");
// dance("shivam");
// dance("Ankit");

// function add(a,b){
//   console.log(a+b);
// }
// add(5,6);
// add(10,20);
// add(100,200);

// <<<<<function rest>>>>>

// function add(...val){
//    console.log(val);
//}
// add(1,2,3,3,4,5,6);

// return matlab jaha pr function call hua hai waha pr value bhej do
// function add(a,b){
//   return a+b;
// }
// let sum=add(5,6);
// console.log(sum);

// function abcd(v){
//   return 12+v;
// }
// let val=abcd(8);
// console.log(val);

// first class fncs -> fncs can be treated as values

// function abcd(val){
//   val();
// }
// abcd(function () {
//   console.log("Hello World");
// });

// // higher order fncs -> fncs which take other fncs as arguments or return fncs as output

// function xyz(){
//   return function(){
//     console.log("Hello World");
//   }
// }
//    abcd()();

// pure and impure functions

// pure fncs -> fncs which given same input always return same output and does not produce any side effects
// let a=12;
// function pure(){
//   console.log("Hello World");

// impure fncs -> fncs which given same input may return different output and may produce side effects

//function impure(){
//    a++}

// <<<<<<<<<-closures ->>>>> ek fnc jo return kare ek aur function aur return hone wala fnc hamesha use karega parent fnc ke koi variable ko

// function abcd(){
//  let a=12;
//  return function(){
//    console.log(a);
//  }
// }

// <<<<<<<- lexical scope ->>>>> fnc ke andar ke variable ko fnc ke bahar se access nhi kr skte,function ke aandar hi acces karenge

// function abcd(){
//  let a=12;
//  function xyz(){
//   let  b=4;
//   function pqr(){
//     let c=5;
    
//   }
// }
// }

// IFE (immediately invoked function expression)

// (function(){
//   console.log("Hello World");
// })();

//   <<<<<<<-HOIsting->>>>> fnc ko hum fnc ke declare hone se phle bhi call kr skte hai
// fnc statement me hoisting hoti hai

// abcd();
// function abcd(){
//   console.log("Hello World");
// }

// fnc expression me hoisting nhi hoti
// fnc expression ko hum fnc ke declare hone se phle call nhi kr skte
// abcd();
// let abcd=function(){
//   console.log("Hello World");
// }

// function checkAge(age){
//   if(age<18){
//     return "You can't vote";}
//     else{
//     return "You can vote";
//   }}
//    console.log(checkAge(23));

/// write a code for BMI calculator

// function bmiCalculator(weight,height){
//   let bmi=weight/(height*height);
//   return bmi;
// }
// let val=bmiCalculator(65,1.8);
// console.log(val.toFixed(2));

// build a counter using closure

// function counter(){
//   let count=0;
//   return function(){
//     count++;
//     return count;
//   }
// }
// let fnc=counter();
// console.log(fnc());
// console.log(fnc());
// console.log(fnc());
// console.log(fnc());

// let d= counter();
// console.log(d());
// console.log(d());

// ............ARRAYS............

// let arr=[1,2,3,4,5];

//.......methods of array.......

// 1.> push() -> to add element at last


// 2.> pop() -> to remove element from last

// let arr=[1,2,3,4,5];
// arr.pop();
// console.log(arr);

// 3.> shift() -> to remove element from start
// let arr=[1,2,3,4,5];
// arr.shift();
// console.log(arr);

// 4.> unshift() -> to add element at start
// let arr=[1,2,3,4,5];
// arr.unshift(0);
// console.log(arr);

// 5.> splice() -> to add or remove element at specific position
// let arr=[1,2,3,4,5];
// arr.splice(2,0,2.5); //2nd index pr 0 element remove krna hai aur 2.5 add krna hai
// console.log(arr);

// 6.> slice() -> to extract a portion of an array
// let arr=[1,2,3,4,5];
// let newArr=arr.slice(1,4); //1st index se 4th index tak extract krna hai
// console.log(newArr);

// 7.> reverse() -> to reverse an array
// let arr=[1,2,3,4,5];
// arr.reverse();
// console.log(arr);

// 8.> sort() -> to sort an array
// let arr=[5,3,1,4,2];
// let sr = arr.sort(function(a,b){
// return a-b}); //ascending order
// let sr = arr.sort(function(a,b){
// return b-a}); //descending order
// console.log(sr);

// 9.> forEach->sare value me change karta hai.....

// let arr = [11,62,3,4,25];

// arr.forEach(function(val){
   
//     console.log(val + 5);
//   });

// 10.> MAP->map srf tab use karna hai jab aapko ek naya array banana hai pichle array ke data ke basis par

// let newarr = arr.map(function(val){
//   return 18;
// })
// jab bhi aapko aisa koi case dikh jaaye jaha par ek array se naya array banega and wo naya array kuchh values ko rakhega tab map lagega

// 11.> filter->purane array ke kuch member ko hata deta hai aur kuch ko rakh leta hai
// let arr = [1,2,3,4,5,6,7,8];

// let newarr = arr.filter(function(val){
//   if (val > 4) return true ;
// });

// Reduce : kisi array ko reduced kar dena ek value me

// let arr = [1,2,3,4,5,6];

// let ans = arr.reduce(function(accumulator , val){
//   return accumulator + val ;
// }, 0);

// find : value ko find karega

// let arr = [1,2,3,4,5,1,6];
// let va = arr.find(function(val){
//   return val == 1;
// });

// some : true aur false return karega
//  let arr = [10,20,30,32,90];
//  let any = arr.some(function (val){
//   return val > 85;
//  });

// EVERY : sare value ke liye condition true hona chahiya
// let arr = [10,30,32,90];
// eve = arr.every(function(val){
//   return val>5;
// });

// ............ OBJECTS..............

// let obj = {
//   name: "harsh",
//   age:26,
//   food:"malai kovta",
// };
// let aa="name";
// obj[aa];

// const user = {
//   name:"hrishikesh",
//   address:{
//     city:"ballia",
//     pin : 277208,
//     location:{
//       lat:23.2,
//       lng:77.4,
//     },
//   },
// };
// user.address.location.lat
// destructuring = let {lat,lng}=user.address.location;

// LOOPING:for-in,object.keys,object.entries

// let obj ={
//   name:"hrishikesh",
//   age:19,
//   email:hrishikesh@gmail.com,
// };

// for(let key in obj){
//   console.log(key);
// console.log(obj[key]);
// / console.log(key,obj[key]);

// }
// console.log(KeyboardEvent,obj[key]);
//object.keys(obj); = opbject ke sare key ko array me dal deta hai
// object.entries(obj); =array ka array banata hai

// copying object : spread,object.assign,deep clone

// let obj ={
//   name:"hrishikesh",
//   age:19,
//   email:hrishikesh@gmail.com,
//   address: {
//      city:"bhopal",},
// };
// let obj2 = {...obj};

// let obj2 = object.assign({},obj);
// let obj2 = object.assign({price:infinity},obj);
//(JSON.stringify(obj)) = string me badal jayega
//JSON.parse(JSON.stringify(obj))=string ko badal kar actual form me la dega
//let obj2 = JSON.parse(JSON.stringify(obj))=nested structure ko copy karane ke liye

// optional chaining
// obj?.address?.city
//computed properties
//let role="admin";

//let obj ={
//   name:"hrishikesh",
//   age:19,
//   email:hrishikesh@gmail.com,
//   address: {
//      city:"bhopal",},
// [role]:"hrishikesh",
// };





