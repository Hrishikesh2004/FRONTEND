//.....Topic to be covered....

//SetTimeout,clearTimeout
//setInterval,clearInterval
//Real use:delaying UI actions,auto-refresh


// setTimeout(function(){
//   console.log("hello");
// },5000);

// setInterval(function(){
//   console.log("hello");
// },5000);

// let tm = setTimeout(function(){
//   console.log("hey");
// },3000);

// clearTimeout(tm);

// let tm = setInterval(function(){
//   console.log("hey");
// },3000);

// clearInterval(tm);

//....countDown of 10(practice question)

let count=10;

let interval=setInterval(function(){
  if(count>=1){
    console.log(count);
    count--;
  }
  
  else clearInterval(interval);
},1000);
