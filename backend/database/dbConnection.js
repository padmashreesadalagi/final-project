const mongoose = require('mongoose')

const mongoURL = "mongodb://localhost:27017/BCAQuickBite"
function ConnectDB(){
mongoose.connect(mongoURL)

    .then(function (){
        console.log("MongoDB database connected successfully")
    })
    .catch(function (error) {

        console.log("error  while conecting with database:", error)
    })
}
module.exports = ConnectDB
