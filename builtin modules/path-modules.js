// ===Path module===
const path=require('path');

console.log(path.sep);
// It print rhe path seprator used by your system
//"path.join" joins the path of a file
const filePath=path.join('/content/', 'subfolder', 'test.txt');
console.log(filePath);

// path.basename() : It only return the name of base file
const baseFile=path.basename(filePath);
console.log(baseFile);

// path.resolve(): It joins the given paths together.
const absolute =path.resolve(__dirname,'content','subfolder','test.txt');
console.log(absolute);