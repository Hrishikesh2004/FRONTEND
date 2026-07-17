//..........Callbacks,Promises and Async/Wait........

//Synchronous vs asynchronous js
//Callback pattern and callback hell
//Promises:resolve,reject,then,catch
//async/await syntax,erroe handling with try-catch
//chaining async operation

// koi bhi code js mein line by line chalega aur ye natural pattern bhi hota hai ki code line by line chale,but kabhi kabaar aise cases aate hai life mein jaha par aapka code wait krta hai and utni der mein agla code chal jata hai
console.log("hey1");
console.log("hey2");
setTimeout(() => {
  console.log("hey3");
},2000);
console.log("hey4");

//aisa code jo line by line chale hota hai synchronous code
//aisa code jo jab chalne ke liye ready ho jaaye tab chale wo hai asynchronous

//callback:ek function ko agar aap ek aur function bhej de rahe ho parameter mein.toh wo parameter waala function kahlaata hai callback

function KuchhDerBaadChalega(fnc){
  setTimeout(fnc,Math.floor(Math.random()*20)*1000);
}
KuchhDerBaadChalega(function(){
  console.log("hey");
});

//Callback hell

function profileLekarAao(username,cb){
  console.log("Fetching profile data...");
  setTimeout(() => {
    cb({_id:12122,username,age:26,email:"huihui@hui.com"});
  },2000);
}
function saarePostLekarAao(id,cb){
  console.log("Fetching all post...");
  setTimeout(() =>{
    cb({_id:id,post:["hey","hello","good morning"]});
  },3000);
}
function savedPostNikaalo(id,cb){
  console.log("fetching saved posts...");
  setTimeout(() => {
    cb({_id:id,saved:[1,2,3,3,45,4,323]});
  },3000);
}
profileLekarAao("harsh",function(data){
  console.log(data);
  saarePostLekarAao(data._id,function(post){
    console.log(posts);
    savedPostNikaalo(data._id,function(saved){

    });
  });
});

//....promises...

//aap ek promise banaate ho jo ki do states mein se ek state me jaa sakta hai and wo yaa to resolve hoga ya to teject hoga ab woh kya hoga waqt bataayega par humain dono ke liye code likhna padta hai

//pr resolve kiya toh then chalega
//pr reject hua toh catch chalega

let pr=new Promise(function(res,rej){
  setTimeout(() =>{
    let rn=Math.floor(Math.random()*10);
    if(rn>5) res("resolved with"+rn);
    else rej("rejected with"+rn);
  },3000);
});

pr
.then(function(val){
  console.log(val);
})
.catch(function(val){
  console.log(val);
})

// async await

let pr=new Promise(function(res,rej){
  setTimeout(() =>{
    let rn=Math.floor(Math.random()*10);
    if(rn>5) res("resolved with"+rn);
    else rej("rejected with"+rn);
  },1000);
});
 async function abcd(){
  try{
    let val = await pr;
    console.log(val);
  }
  catch(err){
    console.log(err);
  }
 }
abcd();


