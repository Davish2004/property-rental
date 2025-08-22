const  mongoose = require('mongoose');

const bookschema = new mongoose.Schema({
    author_id:{type: String,unique:true,required:true},
    author_name:{type: String,unique:true,required:true},
    author_genre_type:{type: String,unique:true,required:true},
    author_description:{type: String},
    book_price:{type: Number},
    book_publish_date:{type: String,required:true},
    book_stocks:{type: String,unique:true,required:true},
    book_language:{type: String,unique:true,required:true},
    book_avail_language:{type:[String],unique:true,required:true},


    
})

module.exports = mongoose.model('books',bookschema)