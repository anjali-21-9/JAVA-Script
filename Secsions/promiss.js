// // callback function
// let myCallBackFuction = () => {
//     console.log("I am a callback function")
// };

// let myHigherOrderFunction = (callback) => {
//     console.log("order function")
// };

// let count = 0;

// function myCallBackFuction1() {
//     if (count === 5){
//         clearInterval(timer);
//         console.log(count);
//         console.log("Clear Inerval")
//         return;
//     }
//     console.log(count)
//     count++;
// }
// let timer = setInterval(myCallBackFuction1,1000);

// let myCall = () => console.log("myCall executed");
// setTimeout(myCall, 3000);

//promise
// let myResolve = new Promise((resolve,reject) => {
//     console.log("promise running")
//     setTimeout(() => {
//         resolve([
//             { watchModel: "Balmain", price: 75000 },
//             { watchModel: "Versace", price: 115000 },
//             { watchModel: "Casio", price: 5000 },
//         ])
//     }, 3000);
// });
// async function promiseCall() {
//     let  response = await myResolve;
//     console.log(response);
// }
// promiseCall();

// let myReject = new Promise((response,reject) => {
//     console.log("promise running");
//     setTimeout(() => {
//         reject("promise is reject");
//     }, 3000);
// })
// async function promiseCall1() {
//     try{
//         let response = await myReject;
//         console.log(response);
//     } catch (error){
//         console.log("calling from catch block",error);
//     }
// }
// promiseCall1();

async function myFirstGetMethodDemo() {
    try {
        let response = await fetch("http://gorest.co.in/public/v2/users");
        response = await response.json();
        console.log(response)
    }catch(error) {
        console.log("From Catch block", error)
    }
}
myFirstGetMethodDemo()


async function myFirstPostMethodDemo() {
    try {
        let data = {
        name: "Rahul",
        gender: "Male",
        email: "rahul@gmail.com",
        status: "Active"
        }
        let options = {
            method: "POST",
            headers: {
                 "Content-Type": "application/json",
                 Accept: "application/json",
                 Authorization: "Bearer cb4b4466877b3631baa723c2f483233e8ba5f3b23748bb213c823a06c16f5153"
            },
            body: JSON.stringify(data)
        };
        let response = await fetch("http://gorest.co.in/public/v2/users");
        // response = await response.json();
        // console.log(response)
    }catch(error) {
        console.log("From Catch block", error)
    }
}
myFirstPostMethodDemo()

let data = {
  name: "Rahul Attuluri"
};

let options = {
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: "Bearer cb4b4466877b3631baa723c2f483233e8ba5f3b23748bb213c823a06c16f5153"
  },
  body: JSON.stringify(data)
};

fetch("http://gorest.co.in/public-api/users/1359", options)
  .then(function(response) {
    return response.json();
  })
  .then(function(jsonData) {
    console.log(jsonData);
  });

  
