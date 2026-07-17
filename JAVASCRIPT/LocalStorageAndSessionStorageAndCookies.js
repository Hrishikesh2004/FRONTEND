//.....Topic to be covered...

//localStorage API:setItem,getItem,removeItem,clear
//sessionStorage API
//Storing/retrieving string vs JSON
//Basic cookies structure(manual key=value;path=/format)

//...LocalStorage....->aapke browser ke ander data store karna jo ki browser band hone par bhi delete nahi hoga

//...SessionStrogae->ye aapke data temporarily store karta hai matlb tab band hua aur data delete ho jayega

//...cookies->ye bhi data store karta hai and aapka data browser ke cookies naam ki property main save hota hai and ye cookies concept kaam data ya light data ke liye hota hai

//...............localStorage me kya padhna hai...............
//..store kaise kare->setItem
localStorage.setItem("name","harsh");
//..data fetch kaise kare->getItem
localStorage.getItem("name");
//...remove kaise karte hai
localStorage.removeItem("name");

//....JSON.Stringify() ->kisi bhi chizz to string bana deta hai

//LocalStorage me arrays wagara nahi store nahi kar sakte hai isliye usse string bana  kar store karte hai,jab localStoge se dat wapas nikalte hai woh string milta hai,string se usse apne natural form me lane ke liye JSON.parse() karte hai

localStorage.setItem("friends",JSON.stringify(["akash","harsh","amit"]));
let actualarray=JSON.parse(localStorage.getItem("friends"));
console.log(fr);