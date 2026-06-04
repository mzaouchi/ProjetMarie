const mongoose = require('mongoose')

const userSchema = mongoose.Schema(
    {
        name : String,
        email : {type : String, required : true, unique : true},
        password : {type : String, required : true},
        address : String,
        telephone : Number,
        role : {type : String, default : 'admin'}
    }
)

module.exports = mongoose.model('tutouser', userSchema)