const  mongoose = require('mongoose')

const publishermodel = new mongoose.Schema({
    name:{type: String},
    mobile_number: {type:Number,unique:true},
    email:{type:String,unique:true,required:true},
    adress:{type:String,}
})

module.exports = mongoose.model('publisher',publishermodel)