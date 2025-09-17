// ======fs module=======
// ==Synchronus approach==
const{readFileSync, writeFileSync}=require('fs');
//readFileSync(path,encoding) it reads from a file
console.log("start");
const first=readFileSync('../content/first.txt','utf8') ;
const second=readFileSync('../content/second.txt','utf8') ;
console.log(first);
console.log(second);
// writeFileSync() : It writes in a file and if the file we want to write in is not present it creates aa file at the given path. It also overwrite the text already written in file

// writeFileSync('./content/result-sync.txt',`A le chak me a gya ${first} , ${second}`)

// As the obove code overwrite the content already present in the file and we dont want to overwrite the content already present in file and add new content in file we should use {flag: 'a'} it will append the new text to the previous text so it will be written as
writeFileSync('../content/result-sync.txt',`A le chak me a gya ${first} , ${second}`, {flag:'a'})
console.log("Done with this task");
console.log("Statting the next one");

