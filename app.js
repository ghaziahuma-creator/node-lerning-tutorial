// const num=28;
// if(num>20){
//     console.log("Large numder");
// }else{
//     console.log("small number");
// }
// console.log(`Hey this is my first node app !!!`);
// console.log(__dirname);
// console.log(__filename);
// setInterval(()=>{
// console.log("I am an IT Student");
// },1000);
// const Secret='Super Secret';
// const Adisa= "Adisa";
// const susen= "susen";
// const sayHi =(name)=>{
//     console.log(`Hello there ${name}`);
// };

//Syntax to access data shared via module
// const names=require('./names');
// const sayHi=require('./utils');
// require('./mind-granade');
//console.log(names);
// const data=require('./alternative-flavor');
// console.log(data);
// sayHi(`Brother`);
// sayHi(names.Adisa);
// sayHi(names.susen);

// It uses common js ,In node every file is module (by default)
// Modules- Its encapsulated code(and we only share minimun)

// =========HTTP Module========
const http= require('http');
// req: It stands for request 
// res:It stand for response
const server =http.createServer((req,res)=>{
    if(req.url === '/'){
        res.end("Welcome to our home page");
    }
    if(req.url === '/about'){
        res.end('Here is our short histor y');
    }
    res.end(`
        <h1>Oops!</h1>
        <p>We can't find the page you are looking for</p>
        <a href="/">Back home</a>
        `
    )
})
server.listen(5000);