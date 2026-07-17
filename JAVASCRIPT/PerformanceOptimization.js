//..........Performance OPtimization.............

//Debouncing and throttling
//Lazy Loading Images(with IntersectionObserver)
//code Splitting(intro level)
//Avoiding unnecessary reflows and repaints
//Memory leaks:timers,Event listener

//debouncing:aap koi action kar rahe ho and app ye nahi chaahte har action pe kuchh ho,jab bhi mere actions ke beech main koi specific gap aajaye toh fir reaction perform ho
 let input=document.querySelector("input");

 function debounce(fnc,delay){
  let timer;
  return function(...args){
    clearTimeout(timer);
    timer=setTimeout(() =>{
      fnc(...args);
    },delay);
  };
 }
 input.addEventListener("input",debounce(function(){
  console.log("good");
 },1000)
);

//throttle:interval par chalunga,action agar hota raha and aapne ek interval bataya toh utne interval me aapka event chalega

let input=document.querySelector("input");

function throttle(fnc,delay){
  let timer=0;
  return function(...args){
    let now=Date.now();
    if(now-timer >= delay){
      timer=now;
      fnc(...args);
    }
  };
 }
 input.addEventListener("input",throttle(function(){
  console.log("good");
 },1000)
);

//Lazy Loading Images(with IntersectionObserver)

let imgs=document.querySelectorAll("img");

const observer=new IntersectionObserver(
  function(entries,observer){
    entries.forEach(function(entry) {
      if(entry.isIntersecting){
        const img=entry.target;
        img.src=img.dataset.src;
        img.classList.add("loaded");
        observer.unobserve(entry);
      }
    });
  },{
    root:null,
    threshold:0.1,
  }
);
imgs.forEach(function(img){
  observer.observe(img);
})

//code Splitting(intro level)

const btn=document.querySelector("button");

btn.addEventListener("click",async function(){
  let heavy = await import("./heavy.js");
  heavy.veryHeavy();
});
//in file heavy.js
export function veryHeavy(){
  console.log("giant feature loaded...");
  alert("heavy feature loading completed...");
}

//Avoiding unnecessary reflows and repaints

const ul=document.querySelector("ul");
const space=document.createDocumentFragment();

for(let i=0;i<100;i++){
  const li=document.createElement("li");
  li.textContent=i;
  space.appendChild(li);
}
ul.appendChild(space);

//Memory leaks:timers,Event listener

let count=0;
const int=setInterval(() =>{
  if(count<10){
    count++;
    console.log(count);
  }
  else{
    clearInterval(int);
    console.log("finished");
  }
},500);


