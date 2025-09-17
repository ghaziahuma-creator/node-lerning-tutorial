// ======OS module=====//
// A builtin module provides many useful properties and methods for interacting with OS as well as the server

const os= require('os');
// Info about current user
const user=os.userInfo()
console.log(user)
// Method return the uptime of the system in seconds
console.log(`System uptime is ${os.uptime()} seconds`)

const currentOs={
    name:os.type(),
    release: os.release(),
    totalmem: os.totalmem(),
    freemem: os.freemem(),
}
console.log(currentOs);