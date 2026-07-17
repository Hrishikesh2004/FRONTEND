//........Design Pattern in JS...........

//module pattern(IIFE->Immediately invoked Function Expression)
//revealing Module Pattern
//Factory Function Pattern
//Observer Pattern(Basic pub-sub)

//Module Pattern ek desigh pattern hai jisme hum apna code ek self executing function(IIFE) ke andar likhte hain,taki variables aur functions private rahen
//iske ander se hum sirf wahi cheezein return karte hai jo bahr use karni hain
//Is pattern ka main fayda hai data hiding(encapsulation) aur clean structure taaki code secure,reuseable aur manageable ban sake.
let Bank=(function(){
  let bankbalance=120000;

  function checkBalance(){
    console.log(bankbalance);
  }

  function setBalance(val){
    bankbalance=val;
  }

  function withdraw(val){
    if(val<=bankbalance){
      bankbalance-=val;
      console.log(bankbalance);
    }
  }
  return{
    checkBalance,
    setBalance,
    withdraw,
  };
})();

Bank.withdraw(11000);

//Revealing Module Pattern :same as module pattern antar yahi hai ki jab object bhej rahe ho toh uska naam apne according rakh sakte hai
return{
  check:checkBalance,
  set:setBalance,
  draw:withdraw,
};

//Factory Function Pattern : Ek function banate ho jo object create karta hai(factory=object banane ki machine)

//Factory Function Pattern ek aisa design pattern hai jisme hum ek simple function likte hain jo naye objects banakar return karta hai,bina class ya new keyword use kiye

//Is pattern ka main idea hai:object creation ko ek function ke through control karna 

//har baar jab tum factory functiom call karte ho tumhe ek naya object milta hai jisme apne methods aur(agar chaho toh)private data ho sakta hai

function createProduct(name,price){
  let stock=10;
  return{
    name,
    price,
    checkstock(){
      console.log(stock);
    },
    buy(qty){
      if(qty<=stock){
        stock-=qty;
        console.log(`${qty} pieces booked - ${stock} pieces left.`);
      }
      else{
        console.error(`we only have ${stock} pieces left.`);
      }
    },
    refill(qty){
      stock += qty;
      console.log(`refilled the stock - ${stock} pieces now.`)
    },
  };
}

let iphone = createProduct("iphone",70000);
let kitkat = createProduct("kitkat",10);

// Observer pattern

class YoutubeChannel {
  constructor(){
    this.subscribers = [];
  }

  subscribe(user){
    this.subscribers.push(user);
    user.update(`${user.name},You have subscribed the channel.`);
  }
  unsubscribe(user){
    this.subscribers=this.subscribers.filter((sub) => sub!==user);
    user.update(`You have un-subscribed the channel.`);
  }
  notify(message){
    this.subscribers.forEach((sub) => sub.update(message));
  }
}

class User{
  constructor(name){
    this.name=name;
  }
  update(data){
    console.log(`&{this.name},${data}`);
  }
}

let sheryians =new YoutubeChannel();
let user1=new User("harsh");

sheryians.subscribe(user1);
sheryians.notify("we are closing the channel because it's april 1st");


