//Topic to be covered.......
//Event Binding:addEventListener,removeEventListener
//Common Events:click,input,change,submit,mouseover,mouseout,mousemove,keyup,keydown
//Event object:target,type,preEventDefault
//Event bubbling and capturing
//Event delegation

// Browser me page par koi bhi harkat karo event raise ho jayega
//kuchh screen  par ho aur aapko reaction dena ho toh uss waqt Event Handling karni hogi
// Event matlb hota hai koi action hua hai
// Event listener ka matlb hai aapne koi action ka reaction diya

//select the paragraph first
// let p=document.querySelector("p");
// p.addEventListener("click",function(){
//   p.style.color="green";
// })

// let p=document.querySelector("p");
// p.addEventListener("dblclick",function(){
//   p.style.color="blue";
// })

//let p=document.querySelector("p");
//funtion dblclick(){
//    p.style.color="blue";
//    }
//p.addEventListener("dblclick",dblclick);
//p.removeEventListener("dblclick",dblclick);

//let input=document.querySelector("input");
//input.addEventListener("input",function(){
//   console.log("typeed")
// });

//let inp=document.querySelector("input");
//inp.addEventListener("input",function(details){
//if(details.data!==null){
// console.log(details.data);}
//});

// change Event tab chalta hai jab aapka koi input select ya textarea main koi change hojaye
// let sel=document.querySelector("select");
// let device=document.querySelector("#device");

// sel.addEventListener("change",function(dets){
//   device.textContent=`${dets.target.value} Device selected`;
// });

//...  submit ...

// let form=document.querySelector("form");
// form.addEventListener("submit",function(dets){
//   dets.preventDefault();
// })

//....mouseover....

// let abcd=document.querySelector("#abcd");
// abcd.addEventListener("mouseover",function(){
//   abcd.style.backgroundColor="yellow";
// });
// abcd.addEventListener("mouseout",function(){
//   abcd.style.backgroundColor="red";
// });

//.....mousemove.....

// let abcd=document.querySelector("#abcd");
// window.addEventListener("mousemove",function(dets){
//   abcd.style.top=dets.clientY +"px";
//   abcd.style.left=dets.clientX +"px";
// });

//....Event bubbling......

// jispar Event aayega agar uspar listener nahi hua to humara event uska parent par listener dhundhega aur aisa karte upar ki taraf move karega

//....Event capturing:opposite nature of Event Bubbling

//pattern neeche se uppar ki taraf nahi,uppar se neeche ki taraf aayega