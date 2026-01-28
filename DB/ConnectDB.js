const mongoose = require('mongoose')

const conntectDB = ()=> {
    return mongoose.connect(process.env.MONGODB_URL,{
        
    }) .then((data)=> {
        console.log(' Database connect successful');
    })
    .catch((err)=> {
        console.log(err)
    })
}

module.exports = conntectDB