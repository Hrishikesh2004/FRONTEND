//....Fetch API + HTTP Basics.......

//Fetch API:GET,POST basics
//Headers,status codes,JSON parsing
//Form submission via fetch
//Error handling with response.ok and try-catch
//Basic REST principles

//JSON:Javascript Object Notation

//Fetch API

fetch("https://randomuser.me/api/")
  .then((rawdata) =>{
    return rawdata.json();
  })
  .then((data) =>{
    console.log(data.results[0].name.first);
  })
  .catch((err) =>{
    console.log(err);
  });