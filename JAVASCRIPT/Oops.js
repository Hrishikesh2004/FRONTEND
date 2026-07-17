//...........Object-Oriented Javascript.............

//constructor functions and prototypes
//new keyword behavior
//ES6 classes:constructor,methods,extends,super
//Prototypal inheritance vs classical inheritance
//Encapsulation(private fields using #)

//constructor function

function CreatePencil(name,price,color,company){
  this.name=name;
  this.price=price;
  this.color=color;
  this.company=company;
  this.write=function(text){
    let h1=document.createElement("h1");
    h1.textContent=text;
    h1.style.color=color;
    document.body.append(h1);
  };
}
let pencil=new CreatePencil("Natraj",10,"black","natraj");
let pencil2=new CreatePencil("apsara",8,"red","apsara");

//prototype:
//agar prototype constructor function koi field apne prototype par attach karle to us constructor se bannane waale sabhi new instances yaani ki objects ke pass wo field automatically chali jati hai

function CreatePencil(name,price,color,company){
  this.name=name;
  this.price=price;
  this.color=color;
  this.company=company;
  CreatePencil.prototype.write=function(text){
    let h1=document.createElement("h1");
    h1.textContent=text;
    h1.style.color=this.color;
    console.log(h1);
    document.body.append(h1);
  };
}
let pencil=new CreatePencil("Natraj",10,"black","natraj");
let pencil2=new CreatePencil("apsara",8,"red","apsara");

//class

class CreatePencil{
  constructor(name,company,price,color){
    this.name=name;
    this.company=company;
    this.price=price;
    this.color=color;
  }

  erase(){
    document.body.querySelectorAll("h1").foeEach((elem) => {
      if(elem.style.color===this.color){
        elem.remove();
      }
    });
  }
  write(text){
    let h1=document.createElement("h1");
    h1.textContent=text;
    h1.style.color=this.color;
    document.body.appendChild(h1);
  }
}
let p1=new CreatePencil("natraj","natraj",10,"black");
let p2=new CreatePencil("apsara","apsara",15,"blue");

//classical inheritance:classes banana aur unhe extend karna
//prototypal inheritance:object se object inherit karna ||ye shirf javascript me hota hai
//ek object hai, aap chaaho to uski saari props/methods ko inherit kara dete ho doosre object mein 

let coffee={
  color:"dark",
  drink:function(){
    console.log("gut gut gut");
  },
};

let arabiataCoffee=Object.create(coffee);
arabiataCoffee.taste="bitter";
arabiataCoffee.drink();
