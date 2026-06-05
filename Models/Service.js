const mongoose = require('mongoose')

const serviceSchema = mongoose.Schema(
    {
       title : String,
       description : String,
       image : String,
       prix : Number

    }
)

module.exports = mongoose.model('service', serviceSchema)