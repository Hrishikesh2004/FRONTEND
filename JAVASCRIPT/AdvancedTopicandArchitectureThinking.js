//..........Advanced Topics And Architecture Thinking.........

//pure vs impure functions
//Functional Programming basics(map/filter/reduce as pipeline)
//Separation of concerns(DOM vs logic)
//custom utilities(e.g.,own implementation of map,deep clone)
//How js works in browser(Event Loop,Web APIs,call Stack)

//separation of concern:DOM ka code and logic ka code alag rehna chahiya

const btn=document.querySelector("button");
const ul=document.querySelector("ul");

function add(n1,n2){
 return n1+n2;
}

btn.addEventListener("click",function(){
  const num1=Math.floor(Math.random()*10);
  const num2=Math.floor(Math.random()*10);

  let finalAdd=add(num1,num2);

  let li=document.createElement("li");
  li.textContent=finalAdd;
  ul.appendChild(li);
  });

//custom utility

//map:ek array ke top pe chalta hai and us array ke sabhi members uss map function ke andar aata hai and map function ek naya array return karta hai and uss naye array mein jo bhi map ne return kiya hoga wahi placed hota hai

const arr=[1,2,3,4,5];

function myMap(arr,callback){
  let newarr=[];
  for(let i=0;i<arr.length;i++){
    newarr.push(callback(arr[i],i,arr));
  }
  return newarr;
}

let ans=myMap(arr,function(val){
  return val+2;
});

//Deep clone


//Call Stack(Execution stack).....

//Js single-threaded hai:ek time par ek hi kaam karta hai
//Jab tum function call karte ho woh stack ke top par chala jata hai.
//Function complete hone ke baad stack se nikal jata hai(pop ho jata hai).

function a(){
  console.log("a");
}
function b(){
  a();
  console.log("b");
}
function c(){
  b();
  console.log("c");
}
c();

//Web Apis:console,setTimeout,setInterval,alert,prompt,Js ka part nahi hota hai,web api kuch feature hote hai jo ki browser deta hai js me usekarne ke liye

//Event loop:Event loop checks that the call stack is empty or not,if call stack is empty then move task from task queue to call stack