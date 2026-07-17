let email=document.querySelector("#email");
let password=document.querySelector("#password");
let email=document.querySelector("form");

form.addEventListener("submit",function(dets){
  dets.preventDefault();

  document.querySelector("#emailError").textContent="";
  document.querySelector("#emailError").textContent="";

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  
  let emailans=emailRegex.test(email.value);
  let passwordans=passwordRegex.test(passwoord.value);

  let isValid=true;

  if(!emailans){
    document.querySelector("#emailMessage").textContent = "Email is incorrect";
    document.querySelector("#emailError").Style.display="initial";
    isValid=false;
  }

  if(!passwordans){
    document.querySelector("#passwordError").textContent="password is incorrect";
    document.querySelector("#passwordError").Style.display="initial";
    isValid=false;
  }

  if(isValid){
    document.querySelector("#resultMessage").textcontent="Everything is corect";
  }
});
