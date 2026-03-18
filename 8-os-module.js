const os = require('os') //built in module

// info current user
const user = os.userInfo();
console.log(user)

// method returns system uptime in seconds
console.log(`system uptime: ${os.uptime()} seconds`)

const currentOS = {
  name: os.type(),
  release: os.release(),
  totalMem: os.totalmem(),
  freeMem: os.freemem()
}
console.log(currentOS);