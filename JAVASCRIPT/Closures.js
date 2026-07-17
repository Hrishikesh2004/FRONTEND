// Scope,Execution Context And Closures

//...Topic to be covered...

//Variable Scope:global,block,functional
//Execution context:memory creation & execution phase
//Lexical scope vs dynamic scope
//Closures definition and how variables are preserrved
//Use cases:private counter,encapsulation



//Execution Context:javascript sabse pahle jaise hi aapka function dekhta hai sabse pahle javascript bnata hai Execution Context ,ye ek process hai jo ki do different phases main chalta hai,memory phase and doosra ka naam hai execution phase

//Lexical Scoping:javascript me lexical scoping hi use hoti hai.Lexical Scoping->ki aap kaha par physically avilable ho ye poori tareeke se depend karta hai ki aap kya acces kr paaoge

//dynamic scoping:kaha se call kr rhe ho uspe depend krega ki kya value milegi

//...Closures:Closures hota hai functions jo ki kisi parent function ke ander ho aur andar waala function return ho raha hai and returning function use kare parent function ka koi variable
function abcd(){
  let a=12;
  return function(){
    console.log(a);
  };
}
let fnc=abcd();
fnc();

//ye sach hai ko fnc ke khatam hone par aapka fnc and uske variables khtm hojaate hai par jab bhi closures banta hai toh aapka fnc aur uske variables ka ek backlink bnaya jaata hai aur uska naam hota hai [[environment]]

//...private counter

function countForMe(){
  let c=0;
  return function(){
    c++;
    console.log(c);
  };
}
let fnc=countForMe();
fnc();
fnc();
fnc();

//.....Encapsulation

function clickLimiter(){
  let click=0;
  return function(){
    if(click<5){
      click++;
      console.log(`clicked :${click} times`);
    }
    else{
      console.error("LIMIT EXCEEDED, TRY AFTER SOME TIME");
    }
  };
}
let fnc=clickLimiter();
fnc();
fnc();
fnc();
fnc();
fnc();

//......this keyword.......
//->this in global scope,function,method,event handler,class
//->Arrow function and lexical this
//->manual binding:bind,call,apply


//this keyword ek special keyword hai,kyuki jaise ki baaki saare keyword ki value ya unka nature same rehta hai this ka value ya nature badal jaata hai iss baat se ki aap usey kaha youse kar rahe ho

console.log(this);
//global scope me this ka value hota hai window(supreme)

//function ke andar bhi iski value window hoti hai
function abcd(){
  console.log(this);
}
abcd();

//function jo object ke andar hai usse method kahte hai
// method ke andar this ka value object ho jata hai
//method with ES5 function:object
//method with Es6 arrow function:window
//ES5 function inside ES5 method:window
//arrow function inside ES5 metod:object
let obj={
  name:"harsh",
  age:28,
  sayname:function(){
    console.log(this.age);
  },
};
obj.sayname();

//Event handler->yaha par this hota hai jis par addEventListener(event handler) laga ho

document.querySelector("h1").addEventListener("click",
  function(){
    console.log((this.style.color ="red"));
  }
);

//class->class ke andar this ki value blank object hoti hai jab aap new keyword ke sath call karte ho

class Abcd{
  constructor(){
    console.log("heyhe");
    this.a=12;
  }
}
let val=new Abcd();

//Arrow function

let obj = {
  name:"harsh",
  age:29;
  sayName:() => {
    console.log(this);
  },
};

//Arrow function and lexical this:arrow function ke position par depend karega

let obj= {
  sayName: ()=>{

  }
}

//call,apply,bind
//function ko call karte waqt aap set kr skte ho ki uski this ki value kya hogi

let obj={
  name:"harsh",
  age:26,
};

function abcd(){
  console.log(this.age);
}
abcd.call(obj);
//-----------------------------------
let obj={
  name:"harsh",
  age:26,
};

function abcd(a,b,c){
  console.log(this,a,b,c);
}
abcd.call(obj,1,2,3);

//apply me sirf do parameter bhej sakte hai,pahla wala object jisko this banana hai aur dushra wala saari value woh bhi array ke andar

abcd.apply(obj,[1,2,3]);

//bind call ki tarah hi hai but ye execute nahi hota hai balki jaha par bhi likhoge waha ek naya function de deta hai
let fnc=abcd.bind(obj,1,2,3);
fnc();


