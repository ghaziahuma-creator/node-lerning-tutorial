// ======fs module=======
// ==Asyncronus approach==//
const{readFile, writeFile}=require('fs');
console.log("Start");
// readFile(): It reads the data from file

// readFile('./content/first.txt','utf-8',(err,result)=>{
//     if(err){
//         console.log(err);
//         return;
//     }
//     console.log(result);
// })

// Now we will use async method to read from 2 files and write it in a third file
// Here we are creating a callback hell
readFile('../content/first.txt','utf8',(err,result)=>{
    if(err){
        console.log(err);
        return;
    }
    const first=result;
    readFile('../content/second.txt','utf8',(err,result)=>{
        if(err){
        console.log(err);
        return;
    }
   const second=result;
   writeFile('../content/result-async.txt',`This is the result : ${first}, ${second} `,(err,result)=>{
        if(err){
        console.log(err);
        return;
    } 
 console.log("Done with this task");
}) 
}
    )
    
})
console.log("Starting next task");
// Next we will discuuss the alternatives of ths callback hell and alternatives are using promoises and async await andand diffrence between syncronus(blocking) approach and asyncronus(blocking) approach 